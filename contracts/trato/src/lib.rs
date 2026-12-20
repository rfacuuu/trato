#![no_std]
//! Trato - escrow for creative work on Stellar.
//!
//! A client pays USDC into the contract for a deliverable. The money is split
//! between the people who did the work (basis points that add up to 10_000) and
//! every state change is a public, verifiable record on chain.

use soroban_sdk::{
    contract, contracterror, contractevent, contractimpl, contracttype, token, Address, BytesN,
    Env, Vec,
};

/// Basis points denominator: splits must add up to this.
pub const BPS_DENOMINATOR: u32 = 10_000;

/// A delivery needs at least a minute of payment window, and no more than a year.
pub const EXPIRY_MIN_SECONDS: u64 = 60;
pub const EXPIRY_MAX_SECONDS: u64 = 365 * 24 * 60 * 60;

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum Status {
    /// Created, nobody has paid yet.
    Created,
    /// Client paid, collaborators can claim.
    Paid,
    /// Every collaborator claimed their share.
    Closed,
    /// Owner returned the money to the client before anyone claimed.
    Refunded,
    /// The payment window ran out: the unclaimed balance went back to the client.
    Expired,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Split {
    pub collaborator: Address,
    pub bps: u32,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Delivery {
    pub id: u64,
    pub owner: Address,
    pub price: i128,
    pub splits: Vec<Split>,
    pub metadata_hash: BytesN<32>,
    pub status: Status,
    pub payer: Option<Address>,
    pub claimed_bps: u32,
    pub claimed_count: u32,
    pub paid_out: i128,
    pub created_at: u64,
    pub paid_at: u64,
    pub expires_at: u64,
    pub closed_at: u64,
}

#[contracttype]
pub enum DataKey {
    Token,
    NextId,
    Delivery(u64),
    OwnerIndex(Address),
    Claimed(u64, Address),
}

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum Error {
    InvalidPrice = 1,
    InvalidSplits = 2,
    DuplicateCollaborator = 3,
    NotFound = 4,
    SplitsLocked = 5,
    InvalidStatus = 6,
    NotCollaborator = 7,
    AlreadyClaimed = 8,
    NotFullyClaimed = 9,
    NothingToRefund = 10,
    NotOwner = 11,
    NotExpired = 12,
    InvalidExpiry = 13,
    PaymentWindowClosed = 14,
}

#[contractevent]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Created {
    #[topic]
    pub id: u64,
    pub owner: Address,
    pub price: i128,
}

#[contractevent]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Paid {
    #[topic]
    pub id: u64,
    pub payer: Address,
    pub amount: i128,
}

#[contractevent]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Claimed {
    #[topic]
    pub id: u64,
    pub collaborator: Address,
    pub amount: i128,
}

#[contractevent]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Refunded {
    #[topic]
    pub id: u64,
    pub payer: Address,
    pub amount: i128,
}

#[contractevent]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Closed {
    #[topic]
    pub id: u64,
}

#[contractevent]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Expired {
    #[topic]
    pub id: u64,
    pub payer: Address,
    pub amount: i128,
}

#[contract]
pub struct Trato;

#[contractimpl]
impl Trato {
    /// `token` is the SEP-41 asset used for every delivery in this deployment
    /// (USDC on testnet).
    pub fn __constructor(env: Env, token: Address) {
        env.storage().instance().set(&DataKey::Token, &token);
        env.storage().instance().set(&DataKey::NextId, &1u64);
    }

    /// The owner (the person doing the work) creates a delivery: a price in the
    /// token's smallest unit, the split between collaborators, and a 32 byte
    /// hash of the brief/deliverable metadata.
    pub fn create_delivery(
        env: Env,
        owner: Address,
        price: i128,
        splits: Vec<Split>,
        metadata_hash: BytesN<32>,
        expires_at: u64,
    ) -> Result<u64, Error> {
        owner.require_auth();
        if price <= 0 {
            return Err(Error::InvalidPrice);
        }
        validate_splits(&splits)?;
        let now = env.ledger().timestamp();
        if expires_at < now + EXPIRY_MIN_SECONDS || expires_at > now + EXPIRY_MAX_SECONDS {
            return Err(Error::InvalidExpiry);
        }

        let id: u64 = env.storage().instance().get(&DataKey::NextId).unwrap_or(1);
        env.storage().instance().set(&DataKey::NextId, &(id + 1));

        let delivery = Delivery {
            id,
            owner: owner.clone(),
            price,
            splits,
            metadata_hash,
            status: Status::Created,
            payer: None,
            claimed_bps: 0,
            claimed_count: 0,
            paid_out: 0,
            created_at: env.ledger().timestamp(),
            paid_at: 0,
            expires_at,
            closed_at: 0,
        };
        env.storage().persistent().set(&DataKey::Delivery(id), &delivery);

        let mut ids: Vec<u64> = env
            .storage()
            .persistent()
            .get(&DataKey::OwnerIndex(owner.clone()))
            .unwrap_or(Vec::new(&env));
        ids.push_back(id);
        env.storage()
            .persistent()
            .set(&DataKey::OwnerIndex(owner.clone()), &ids);

        Created {
            id,
            owner,
            price,
        }
        .publish(&env);
        Ok(id)
    }

    /// Replace the split while nobody has paid yet.
    pub fn set_splits(env: Env, id: u64, splits: Vec<Split>) -> Result<(), Error> {
        let mut delivery = load(&env, id)?;
        delivery.owner.require_auth();
        if delivery.status != Status::Created {
            return Err(Error::SplitsLocked);
        }
        validate_splits(&splits)?;
        delivery.splits = splits;
        env.storage().persistent().set(&DataKey::Delivery(id), &delivery);
        Ok(())
    }

    /// The client pays the price into the contract.
    pub fn pay(env: Env, id: u64, payer: Address) -> Result<(), Error> {
        let mut delivery = load(&env, id)?;
        payer.require_auth();
        if delivery.status != Status::Created {
            return Err(Error::InvalidStatus);
        }
        if env.ledger().timestamp() >= delivery.expires_at {
            return Err(Error::PaymentWindowClosed);
        }

        let token = token_client(&env);
        token.transfer(&payer, &env.current_contract_address(), &delivery.price);

        delivery.status = Status::Paid;
        delivery.payer = Some(payer.clone());
        delivery.paid_at = env.ledger().timestamp();
        env.storage().persistent().set(&DataKey::Delivery(id), &delivery);

        Paid {
            id,
            payer,
            amount: delivery.price,
        }
        .publish(&env);
        Ok(())
    }

    /// A collaborator takes their share once the client paid.
    pub fn claim(env: Env, id: u64, collaborator: Address) -> Result<i128, Error> {
        let mut delivery = load(&env, id)?;
        collaborator.require_auth();
        if delivery.status != Status::Paid {
            return Err(Error::InvalidStatus);
        }

        let mut bps: u32 = 0;
        let mut found = false;
        for split in delivery.splits.iter() {
            if split.collaborator == collaborator {
                bps = split.bps;
                found = true;
                break;
            }
        }
        if !found {
            return Err(Error::NotCollaborator);
        }
        let claimed_key = DataKey::Claimed(id, collaborator.clone());
        if env.storage().persistent().has(&claimed_key) {
            return Err(Error::AlreadyClaimed);
        }

        // The last collaborator to claim takes the rounding dust, so the
        // contract always ends up empty.
        let amount = if delivery.claimed_bps + bps == BPS_DENOMINATOR {
            delivery.price - delivery.paid_out
        } else {
            delivery.price * (bps as i128) / (BPS_DENOMINATOR as i128)
        };

        // Effects before the transfer.
        env.storage().persistent().set(&claimed_key, &true);
        delivery.claimed_bps += bps;
        delivery.claimed_count += 1;
        delivery.paid_out += amount;
        env.storage().persistent().set(&DataKey::Delivery(id), &delivery);

        token_client(&env).transfer(
            &env.current_contract_address(),
            &collaborator,
            &amount,
        );

        Claimed {
            id,
            collaborator,
            amount,
        }
        .publish(&env);
        Ok(amount)
    }

    /// Return the money to the client. Only possible while nothing has been
    /// paid out to a collaborator, i.e. the work was never paid for.
    pub fn refund(env: Env, id: u64) -> Result<(), Error> {
        let mut delivery = load(&env, id)?;
        delivery.owner.require_auth();
        if delivery.status != Status::Paid {
            return Err(Error::InvalidStatus);
        }
        if delivery.claimed_count > 0 {
            return Err(Error::NothingToRefund);
        }
        let payer = delivery.payer.clone().ok_or(Error::InvalidStatus)?;

        delivery.status = Status::Refunded;
        env.storage().persistent().set(&DataKey::Delivery(id), &delivery);

        token_client(&env).transfer(&env.current_contract_address(), &payer, &delivery.price);

        Refunded {
            id,
            payer,
            amount: delivery.price,
        }
        .publish(&env);
        Ok(())
    }

    /// Close a delivery once every collaborator has been paid.
    pub fn close(env: Env, id: u64) -> Result<(), Error> {
        let mut delivery = load(&env, id)?;
        delivery.owner.require_auth();
        if delivery.status != Status::Paid {
            return Err(Error::InvalidStatus);
        }
        if delivery.claimed_bps != BPS_DENOMINATOR {
            return Err(Error::NotFullyClaimed);
        }
        delivery.status = Status::Closed;
        delivery.closed_at = env.ledger().timestamp();
        env.storage().persistent().set(&DataKey::Delivery(id), &delivery);
        Closed { id }.publish(&env);
        Ok(())
    }

    /// Close a delivery whose window ran out and send the unclaimed balance
    /// back to the client. Only the owner can call it, only while the delivery
    /// is Paid, and only after `expires_at`.
    ///
    /// Without this, one collaborator who never claims would leave the rest of
    /// the money locked forever: `refund` needs nobody to have claimed and
    /// `close` needs everyone to have claimed.
    pub fn expire(env: Env, id: u64) -> Result<i128, Error> {
        let mut delivery = load(&env, id)?;
        delivery.owner.require_auth();
        if delivery.status != Status::Paid {
            return Err(Error::InvalidStatus);
        }
        if env.ledger().timestamp() < delivery.expires_at {
            return Err(Error::NotExpired);
        }
        let payer = delivery.payer.clone().ok_or(Error::InvalidStatus)?;
        let remaining = delivery.price - delivery.paid_out;
        if remaining <= 0 {
            return Err(Error::NothingToRefund);
        }

        delivery.status = Status::Expired;
        delivery.paid_out = delivery.price;
        delivery.closed_at = env.ledger().timestamp();
        env.storage().persistent().set(&DataKey::Delivery(id), &delivery);

        token_client(&env).transfer(&env.current_contract_address(), &payer, &remaining);

        Expired {
            id,
            payer,
            amount: remaining,
        }
        .publish(&env);
        Ok(remaining)
    }

    pub fn get_delivery(env: Env, id: u64) -> Result<Delivery, Error> {
        load(&env, id)
    }

    /// Delivery ids created by an owner, oldest first.
    pub fn list_by(env: Env, owner: Address) -> Vec<u64> {
        env.storage()
            .persistent()
            .get(&DataKey::OwnerIndex(owner))
            .unwrap_or(Vec::new(&env))
    }

    pub fn token(env: Env) -> Address {
        token_client(&env).address
    }
}

fn load(env: &Env, id: u64) -> Result<Delivery, Error> {
    env.storage()
        .persistent()
        .get(&DataKey::Delivery(id))
        .ok_or(Error::NotFound)
}

fn token_client(env: &Env) -> token::TokenClient<'_> {
    let token: Address = env.storage().instance().get(&DataKey::Token).unwrap();
    token::TokenClient::new(env, &token)
}

fn validate_splits(splits: &Vec<Split>) -> Result<(), Error> {
    if splits.is_empty() {
        return Err(Error::InvalidSplits);
    }
    let mut total: u32 = 0;
    let mut seen: Vec<Address> = Vec::new(splits.env());
    for split in splits.iter() {
        if split.bps == 0 {
            return Err(Error::InvalidSplits);
        }
        if seen.contains(&split.collaborator) {
            return Err(Error::DuplicateCollaborator);
        }
        seen.push_back(split.collaborator.clone());
        total = total.checked_add(split.bps).ok_or(Error::InvalidSplits)?;
    }
    if total != BPS_DENOMINATOR {
        return Err(Error::InvalidSplits);
    }
    Ok(())
}

mod test;

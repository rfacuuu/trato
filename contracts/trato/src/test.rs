#![cfg(test)]

use super::*;
use soroban_sdk::{
    testutils::{Address as _, Ledger as _},
    token, Address, BytesN, Env, Vec,
};

struct Setup<'a> {
    env: Env,
    contract: TratoClient<'a>,
    token: Address,
    owner: Address,
    client: Address,
    designer: Address,
    illustrator: Address,
}

fn setup<'a>() -> Setup<'a> {
    let env = Env::default();
    env.mock_all_auths();
    env.ledger().set_timestamp(1_700_000_000);

    let admin = Address::generate(&env);
    let token = env.register_stellar_asset_contract_v2(admin.clone()).address();
    let token_admin = token::StellarAssetClient::new(&env, &token);

    let owner = Address::generate(&env);
    let client = Address::generate(&env);
    let designer = Address::generate(&env);
    let illustrator = Address::generate(&env);
    token_admin.mint(&client, &1_000_000_000);
    token_admin.mint(&owner, &10_000);

    let contract_id = env.register(Trato, (&token,));
    let contract = TratoClient::new(&env, &contract_id);

    Setup {
        env,
        contract,
        token,
        owner,
        client,
        designer,
        illustrator,
    }
}

fn two_splits(env: &Env, a: &Address, b: &Address) -> Vec<Split> {
    let mut splits = Vec::new(env);
    splits.push_back(Split { collaborator: a.clone(), bps: 6_000 });
    splits.push_back(Split { collaborator: b.clone(), bps: 4_000 });
    splits
}

fn deadline(env: &Env, seconds: u64) -> u64 {
    env.ledger().timestamp() + seconds
}

fn hash(env: &Env, seed: u8) -> BytesN<32> {
    BytesN::from_array(env, &[seed; 32])
}

fn balance(s: &Setup, who: &Address) -> i128 {
    token::TokenClient::new(&s.env, &s.token).balance(who)
}

#[test]
fn create_and_read_a_delivery() {
    let s = setup();
    let splits = two_splits(&s.env, &s.designer, &s.illustrator);

    let id = s
        .contract
        .create_delivery(&s.owner, &500_000_000, &splits, &hash(&s.env, 7), &deadline(&s.env, 30 * 86_400));

    assert_eq!(id, 1);
    let d = s.contract.get_delivery(&id);
    assert_eq!(d.owner, s.owner);
    assert_eq!(d.price, 500_000_000);
    assert_eq!(d.status, Status::Created);
    assert_eq!(d.payer, None);
    assert_eq!(d.splits.len(), 2);
    assert_eq!(d.metadata_hash, hash(&s.env, 7));
    assert_eq!(d.created_at, 1_700_000_000);
    assert_eq!(s.contract.list_by(&s.owner), Vec::from_array(&s.env, [id]));
}

#[test]
fn list_by_is_per_owner_and_ordered() {
    let s = setup();
    let other = Address::generate(&s.env);
    let splits = two_splits(&s.env, &s.designer, &s.illustrator);

    let a = s.contract.create_delivery(&s.owner, &100, &splits, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400));
    let b = s.contract.create_delivery(&s.owner, &200, &splits, &hash(&s.env, 2), &deadline(&s.env, 30 * 86_400));
    let c = s.contract.create_delivery(&other, &300, &splits, &hash(&s.env, 3), &deadline(&s.env, 30 * 86_400));

    assert_eq!(s.contract.list_by(&s.owner), Vec::from_array(&s.env, [a, b]));
    assert_eq!(s.contract.list_by(&other), Vec::from_array(&s.env, [c]));
    assert_eq!(s.contract.list_by(&s.designer).len(), 0);
}

#[test]
fn rejects_bad_prices_and_bad_splits() {
    let s = setup();

    let splits = two_splits(&s.env, &s.designer, &s.illustrator);
    assert_eq!(
        s.contract.try_create_delivery(&s.owner, &0, &splits, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400)),
        Err(Ok(Error::InvalidPrice))
    );
    assert_eq!(
        s.contract.try_create_delivery(&s.owner, &-5, &splits, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400)),
        Err(Ok(Error::InvalidPrice))
    );

    let mut short = Vec::new(&s.env);
    short.push_back(Split { collaborator: s.designer.clone(), bps: 6_000 });
    assert_eq!(
        s.contract.try_create_delivery(&s.owner, &100, &short, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400)),
        Err(Ok(Error::InvalidSplits))
    );

    let mut over = Vec::new(&s.env);
    over.push_back(Split { collaborator: s.designer.clone(), bps: 6_000 });
    over.push_back(Split { collaborator: s.illustrator.clone(), bps: 5_000 });
    assert_eq!(
        s.contract.try_create_delivery(&s.owner, &100, &over, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400)),
        Err(Ok(Error::InvalidSplits))
    );

    let mut zero = Vec::new(&s.env);
    zero.push_back(Split { collaborator: s.designer.clone(), bps: 0 });
    zero.push_back(Split { collaborator: s.illustrator.clone(), bps: 10_000 });
    assert_eq!(
        s.contract.try_create_delivery(&s.owner, &100, &zero, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400)),
        Err(Ok(Error::InvalidSplits))
    );

    let mut dup = Vec::new(&s.env);
    dup.push_back(Split { collaborator: s.designer.clone(), bps: 5_000 });
    dup.push_back(Split { collaborator: s.designer.clone(), bps: 5_000 });
    assert_eq!(
        s.contract.try_create_delivery(&s.owner, &100, &dup, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400)),
        Err(Ok(Error::DuplicateCollaborator))
    );
}

#[test]
fn splits_can_change_only_before_the_first_payment() {
    let s = setup();
    let splits = two_splits(&s.env, &s.designer, &s.illustrator);
    let id = s.contract.create_delivery(&s.owner, &1_000, &splits, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400));

    let mut swapped = Vec::new(&s.env);
    swapped.push_back(Split { collaborator: s.designer.clone(), bps: 10_000 });
    s.contract.set_splits(&id, &swapped);
    assert_eq!(s.contract.get_delivery(&id).splits.len(), 1);

    s.contract.pay(&id, &s.client);
    assert_eq!(
        s.contract.try_set_splits(&id, &splits),
        Err(Ok(Error::SplitsLocked))
    );
}

#[test]
fn paying_moves_usdc_into_the_contract() {
    let s = setup();
    let splits = two_splits(&s.env, &s.designer, &s.illustrator);
    let id = s.contract.create_delivery(&s.owner, &400_000_000, &splits, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400));

    let client_before = balance(&s, &s.client);
    s.contract.pay(&id, &s.client);

    assert_eq!(balance(&s, &s.client), client_before - 400_000_000);
    let d = s.contract.get_delivery(&id);
    assert_eq!(d.status, Status::Paid);
    assert_eq!(d.payer, Some(s.client.clone()));
    assert_eq!(d.paid_at, 1_700_000_000);

    // Paying twice is rejected.
    assert_eq!(
        s.contract.try_pay(&id, &s.client),
        Err(Ok(Error::InvalidStatus))
    );
}

#[test]
fn collaborators_claim_their_share_and_the_owner_closes() {
    let s = setup();
    let price: i128 = 400_000_000;
    let splits = two_splits(&s.env, &s.designer, &s.illustrator);
    let id = s.contract.create_delivery(&s.owner, &price, &splits, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400));
    s.contract.pay(&id, &s.client);

    let designer_share = s.contract.claim(&id, &s.designer);
    assert_eq!(designer_share, 240_000_000);
    assert_eq!(balance(&s, &s.designer), 240_000_000);

    // Closing before everyone is paid out is rejected.
    assert_eq!(
        s.contract.try_close(&id),
        Err(Ok(Error::NotFullyClaimed))
    );

    let illustrator_share = s.contract.claim(&id, &s.illustrator);
    assert_eq!(illustrator_share, 160_000_000);
    assert_eq!(balance(&s, &s.illustrator), 160_000_000);

    // The contract holds nothing left over.
    let contract_addr = s.contract.address.clone();
    assert_eq!(balance(&s, &contract_addr), 0);

    s.contract.close(&id);
    let d = s.contract.get_delivery(&id);
    assert_eq!(d.status, Status::Closed);
    assert_eq!(d.claimed_bps, BPS_DENOMINATOR);
    assert_eq!(d.claimed_count, 2);
}

#[test]
fn a_collaborator_cannot_claim_twice_or_claim_if_unknown() {
    let s = setup();
    let splits = two_splits(&s.env, &s.designer, &s.illustrator);
    let id = s.contract.create_delivery(&s.owner, &1_000, &splits, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400));

    // Not paid yet.
    assert_eq!(
        s.contract.try_claim(&id, &s.designer),
        Err(Ok(Error::InvalidStatus))
    );

    s.contract.pay(&id, &s.client);
    s.contract.claim(&id, &s.designer);
    assert_eq!(
        s.contract.try_claim(&id, &s.designer),
        Err(Ok(Error::AlreadyClaimed))
    );

    let stranger = Address::generate(&s.env);
    assert_eq!(
        s.contract.try_claim(&id, &stranger),
        Err(Ok(Error::NotCollaborator))
    );
}

#[test]
fn odd_amounts_leave_no_dust_in_the_contract() {
    let s = setup();
    let price: i128 = 1_000_003;
    let mut splits = Vec::new(&s.env);
    splits.push_back(Split { collaborator: s.designer.clone(), bps: 3_333 });
    splits.push_back(Split { collaborator: s.illustrator.clone(), bps: 6_667 });
    let id = s.contract.create_delivery(&s.owner, &price, &splits, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400));
    s.contract.pay(&id, &s.client);

    let a = s.contract.claim(&id, &s.designer);
    let b = s.contract.claim(&id, &s.illustrator);
    assert_eq!(a + b, price);
    assert_eq!(balance(&s, &s.contract.address), 0);
}

#[test]
fn refund_returns_the_money_only_while_nothing_was_paid_out() {
    let s = setup();
    let splits = two_splits(&s.env, &s.designer, &s.illustrator);
    let id = s.contract.create_delivery(&s.owner, &250_000_000, &splits, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400));

    // Unpaid: nothing to refund.
    assert_eq!(
        s.contract.try_refund(&id),
        Err(Ok(Error::InvalidStatus))
    );

    let before = balance(&s, &s.client);
    s.contract.pay(&id, &s.client);
    s.contract.refund(&id);

    assert_eq!(balance(&s, &s.client), before);
    assert_eq!(balance(&s, &s.contract.address), 0);
    let d = s.contract.get_delivery(&id);
    assert_eq!(d.status, Status::Refunded);
    assert_eq!(d.payer, Some(s.client.clone()));
}

#[test]
fn refund_is_blocked_after_a_collaborator_claimed() {
    let s = setup();
    let splits = two_splits(&s.env, &s.designer, &s.illustrator);
    let id = s.contract.create_delivery(&s.owner, &1_000_000, &splits, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400));
    s.contract.pay(&id, &s.client);
    s.contract.claim(&id, &s.designer);

    assert_eq!(
        s.contract.try_refund(&id),
        Err(Ok(Error::NothingToRefund))
    );
}

#[test]
fn unknown_delivery_is_not_found() {
    let s = setup();
    assert_eq!(s.contract.try_get_delivery(&42), Err(Ok(Error::NotFound)));
}

#[test]
fn owner_must_authorize() {
    let env = Env::default();
    let admin = Address::generate(&env);
    let token = env.register_stellar_asset_contract_v2(admin).address();
    let owner = Address::generate(&env);
    let designer = Address::generate(&env);
    let contract_id = env.register(Trato, (&token,));
    let contract = TratoClient::new(&env, &contract_id);

    let mut splits = Vec::new(&env);
    splits.push_back(Split { collaborator: designer, bps: 10_000 });

    // No mock_all_auths: the owner never authorized, so this must fail.
    let res = contract.try_create_delivery(&owner, &100, &splits, &hash(&env, 1), &deadline(&env, 30 * 86_400));
    assert!(res.is_err());
}

#[test]
fn expire_is_blocked_before_the_deadline() {
    let s = setup();
    let splits = two_splits(&s.env, &s.designer, &s.illustrator);
    let id = s.contract.create_delivery(&s.owner, &400_000_000, &splits, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400));
    s.contract.pay(&id, &s.client);
    s.contract.claim(&id, &s.designer);

    let d = s.contract.get_delivery(&id);
    assert_eq!(d.expires_at, d.paid_at + 30 * 86_400);

    // One second before the deadline the money is still locked.
    s.env.ledger().set_timestamp(d.expires_at - 1);
    assert_eq!(s.contract.try_expire(&id), Err(Ok(Error::NotExpired)));

    // A delivery nobody paid cannot expire either.
    let other = s.contract.create_delivery(&s.owner, &1_000_000, &splits, &hash(&s.env, 2), &deadline(&s.env, 30 * 86_400));
    assert_eq!(s.contract.try_expire(&other), Err(Ok(Error::InvalidStatus)));
}

#[test]
fn expire_returns_the_unclaimed_balance_to_the_client() {
    let s = setup();
    let price: i128 = 400_000_000;
    let splits = two_splits(&s.env, &s.designer, &s.illustrator);
    let id = s.contract.create_delivery(&s.owner, &price, &splits, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400));

    let before = balance(&s, &s.client);
    s.contract.pay(&id, &s.client);
    assert_eq!(balance(&s, &s.client), before - price);

    // Only the designer shows up: 60% goes out and the illustrator never claims.
    s.contract.claim(&id, &s.designer);
    assert_eq!(balance(&s, &s.contract.address), 160_000_000);

    let d = s.contract.get_delivery(&id);
    s.env.ledger().set_timestamp(d.expires_at + 1);

    let returned = s.contract.expire(&id);
    assert_eq!(returned, 160_000_000);
    assert_eq!(balance(&s, &s.client), before - 240_000_000);
    assert_eq!(balance(&s, &s.contract.address), 0);

    let after = s.contract.get_delivery(&id);
    assert_eq!(after.status, Status::Expired);
    assert_eq!(after.paid_out, price);
    assert_eq!(after.claimed_bps, 6_000);
}

#[test]
fn expire_cannot_take_a_fully_claimed_delivery() {
    let s = setup();
    let splits = two_splits(&s.env, &s.designer, &s.illustrator);
    let id = s.contract.create_delivery(&s.owner, &1_000_000, &splits, &hash(&s.env, 1), &deadline(&s.env, 30 * 86_400));
    s.contract.pay(&id, &s.client);
    s.contract.claim(&id, &s.designer);
    s.contract.claim(&id, &s.illustrator);

    let d = s.contract.get_delivery(&id);
    s.env.ledger().set_timestamp(d.expires_at + 1);

    // Everything was paid out: the owner closes, expire has nothing to return.
    assert_eq!(s.contract.try_expire(&id), Err(Ok(Error::NothingToRefund)));
    s.contract.close(&id);
    assert_eq!(s.contract.get_delivery(&id).status, Status::Closed);
}

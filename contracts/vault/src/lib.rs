#![no_std]
//! La Bóveda de Trato: guarda XLM en el contrato y los libera a quien
//! presente el código secreto. Reto express de Ship It Argentina (17 dic 2026).

use soroban_sdk::{contract, contractimpl, token, Address, Env, String, Symbol};

const TOKEN: Symbol = soroban_sdk::symbol_short!("token");
const AMOUNT: Symbol = soroban_sdk::symbol_short!("amount");
const CODE: Symbol = soroban_sdk::symbol_short!("code");
const OPEN: Symbol = soroban_sdk::symbol_short!("open");

#[contract]
pub struct Vault;

#[contractimpl]
impl Vault {
    /// Deja la bóveda armada: qué token guarda, cuánto y con qué código se abre.
    pub fn __constructor(env: Env, token: Address, amount: i128, code: String) {
        env.storage().instance().set(&TOKEN, &token);
        env.storage().instance().set(&AMOUNT, &amount);
        env.storage().instance().set(&CODE, &code);
        env.storage().instance().set(&OPEN, &true);
        env.storage().instance().extend_ttl(100_000, 1_000_000);
    }

    /// Abre la bóveda: si el código coincide, manda todo el saldo a quien reclama.
    pub fn claim(env: Env, claimant: Address, code: String) -> i128 {
        let stored: String = env.storage().instance().get(&CODE).unwrap();
        if code != stored {
            panic!("codigo incorrecto");
        }
        let open: bool = env.storage().instance().get(&OPEN).unwrap_or(false);
        if !open {
            panic!("boveda vacia");
        }
        let token: Address = env.storage().instance().get(&TOKEN).unwrap();
        let amount: i128 = env.storage().instance().get(&AMOUNT).unwrap();
        token::Client::new(&env, &token).transfer(
            &env.current_contract_address(),
            &claimant,
            &amount,
        );
        env.storage().instance().set(&OPEN, &false);
        env.storage().instance().extend_ttl(100_000, 1_000_000);
        amount
    }


    /// Si nadie abrió la bóveda, el creador puede recuperar lo que quedó adentro.
    pub fn rescue(env: Env, admin: Address) -> i128 {
        admin.require_auth();
        let open: bool = env.storage().instance().get(&OPEN).unwrap_or(false);
        if !open {
            panic!("boveda vacia");
        }
        let token: Address = env.storage().instance().get(&TOKEN).unwrap();
        let client = token::Client::new(&env, &token);
        let balance = client.balance(&env.current_contract_address());
        client.transfer(&env.current_contract_address(), &admin, &balance);
        env.storage().instance().set(&OPEN, &false);
        env.storage().instance().extend_ttl(100_000, 1_000_000);
        balance
    }


    /// Cualquiera puede sumar XLM a la bóveda mientras siga abierta.
    pub fn top_up(env: Env, from: Address, amount: i128) -> i128 {
        from.require_auth();
        if amount <= 0 {
            panic!("monto invalido");
        }
        let open: bool = env.storage().instance().get(&OPEN).unwrap_or(false);
        if !open {
            panic!("boveda cerrada");
        }
        let token: Address = env.storage().instance().get(&TOKEN).unwrap();
        let client = token::Client::new(&env, &token);
        client.transfer(&from, &env.current_contract_address(), &amount);
        let total: i128 = env.storage().instance().get(&AMOUNT).unwrap();
        let nuevo = total + amount;
        env.storage().instance().set(&AMOUNT, &nuevo);
        env.storage().instance().extend_ttl(100_000, 1_000_000);
        nuevo
    }

    /// El creador vuelve a armar la bóveda con un código nuevo, para prestarla otra vez.
    pub fn reopen(env: Env, admin: Address, code: String) -> bool {
        admin.require_auth();
        env.storage().instance().set(&CODE, &code);
        env.storage().instance().set(&OPEN, &true);
        env.storage().instance().extend_ttl(100_000, 1_000_000);
        true
    }

    /// Cuánto guarda la bóveda.
    pub fn amount(env: Env) -> i128 {
        env.storage().instance().get(&AMOUNT).unwrap_or(0)
    }

    /// Si todavía se puede reclamar.
    pub fn is_open(env: Env) -> bool {
        env.storage().instance().get(&OPEN).unwrap_or(false)
    }
}

#[cfg(test)]
mod test;

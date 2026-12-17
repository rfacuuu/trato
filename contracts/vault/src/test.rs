#![cfg(test)]
use soroban_sdk::{testutils::Address as _, token::StellarAssetClient, Address, Env, String};
use crate::{Vault, VaultClient};

fn setup(env: &Env, amount: i128) -> (VaultClient<'_>, Address, Address) {
    let admin = Address::generate(env);
    let sac = env.register_stellar_asset_contract_v2(admin);
    let token = sac.address();
    let id = env.register(
        Vault,
        (token.clone(), amount, String::from_str(env, "Ship It")),
    );
    StellarAssetClient::new(env, &token).mint(&id, &amount);
    (VaultClient::new(env, &id), id, admin)
}

#[test]
fn entrega_todo_el_saldo_con_el_codigo_correcto() {
    let env = Env::default();
    env.mock_all_auths();
    let (vault, _id, _admin) = setup(&env, 5_555_0000000);
    let claimant = Address::generate(&env);
    let got = vault.claim(&claimant, &String::from_str(&env, "Ship It"));
    assert_eq!(got, 5_555_0000000);
    assert_eq!(vault.amount(), 5_555_0000000);
    assert!(!vault.is_open());
}

#[test]
fn rechaza_un_codigo_equivocado() {
    let env = Env::default();
    env.mock_all_auths();
    let (vault, _id, _admin) = setup(&env, 10_0000000);
    let claimant = Address::generate(&env);
    assert!(vault
        .try_claim(&claimant, &String::from_str(&env, "Ship It!"))
        .is_err());
    assert!(vault.is_open());
}

#[test]
fn el_creador_recupera_lo_que_nadie_reclamo() {
    let env = Env::default();
    env.mock_all_auths();
    let (vault, _id, admin) = setup(&env, 2_500_0000000);
    let got = vault.rescue(&admin);
    assert_eq!(got, 2_500_0000000);
    assert!(!vault.is_open());
}

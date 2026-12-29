#![cfg(test)]
use soroban_sdk::{testutils::Address as _, token::StellarAssetClient, Address, Env, String};
use crate::{Vault, VaultClient};

fn setup(env: &Env, amount: i128) -> (VaultClient<'_>, Address, Address) {
    let admin = Address::generate(env);
    let sac = env.register_stellar_asset_contract_v2(admin.clone());
    let token = sac.address();
    let id = env.register(
        Vault,
        (token.clone(), amount, String::from_str(env, "Ship It")),
    );
    StellarAssetClient::new(env, &token).mint(&id, &amount);
    (VaultClient::new(env, &id), id, admin)
}

/// Igual que setup pero además devuelve el token, para probar top_up.
fn setup_con_token(env: &Env, amount: i128) -> (VaultClient<'_>, Address, Address, Address) {
    let admin = Address::generate(env);
    let sac = env.register_stellar_asset_contract_v2(admin.clone());
    let token = sac.address();
    let id = env.register(
        Vault,
        (token.clone(), amount, String::from_str(env, "Ship It")),
    );
    StellarAssetClient::new(env, &token).mint(&id, &amount);
    (VaultClient::new(env, &id), id, admin, token)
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

#[test]
fn cualquiera_suma_saldo_mientras_la_boveda_esta_abierta() {
    let env = Env::default();
    env.mock_all_auths();
    let (vault, _id, _admin, token) = setup_con_token(&env, 1_000_0000000);
    let amigo = Address::generate(&env);
    StellarAssetClient::new(&env, &token).mint(&amigo, &250_0000000);
    let total = vault.top_up(&amigo, &250_0000000);
    assert_eq!(total, 1_250_0000000);
    assert_eq!(vault.amount(), 1_250_0000000);
}

#[test]
fn no_deja_sumar_cuando_la_boveda_ya_se_abrio() {
    let env = Env::default();
    env.mock_all_auths();
    let (vault, _id, _admin, token) = setup_con_token(&env, 100_0000000);
    let claimant = Address::generate(&env);
    vault.claim(&claimant, &String::from_str(&env, "Ship It"));
    let amigo = Address::generate(&env);
    StellarAssetClient::new(&env, &token).mint(&amigo, &50_0000000);
    assert!(vault.try_top_up(&amigo, &50_0000000).is_err());
}

#[test]
fn el_creador_rearma_la_boveda_con_un_codigo_nuevo() {
    let env = Env::default();
    env.mock_all_auths();
    let (vault, _id, admin, _token) = setup_con_token(&env, 300_0000000);
    let claimant = Address::generate(&env);
    vault.claim(&claimant, &String::from_str(&env, "Ship It"));
    assert!(!vault.is_open());
    assert!(vault.reopen(&admin, &String::from_str(&env, "Otra vuelta")));
    assert!(vault.is_open());
    assert!(vault
        .try_claim(&claimant, &String::from_str(&env, "Ship It"))
        .is_err());
}

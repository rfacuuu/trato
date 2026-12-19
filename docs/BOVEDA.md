# La Bóveda

Reto express de Ship It Argentina, 17 de diciembre. Un segundo contrato, `contracts/vault`, que guarda 5.555 XLM de testnet y se lo entrega a quien mande el código correcto. La pantalla está en la demo: conectás la wallet, escribís el código, firmás y los XLM van a tu cuenta.

[Volver al README](../README.md) · [Abrir la Bóveda en la demo](https://rfacuuu.github.io/trato/#baf-boveda)

| Qué | Valor |
| --- | --- |
| Contrato de la bóveda | `CCU5XT5NMF4DVZNEXTN4SH37EHOMGOFHXOGOGDH4OKCM7W7CWV5EOWHC` |
| Bloqueado | 5.555 XLM (testnet) |
| Código | `Ship It` |
| Explorador | [stellar.expert](https://stellar.expert/explorer/testnet/contract/CCU5XT5NMF4DVZNEXTN4SH37EHOMGOFHXOGOGDH4OKCM7W7CWV5EOWHC) |

```rust
pub fn claim(env: Env, claimant: Address, code: String) -> i128
pub fn rescue(env: Env, admin: Address) -> i128 // el creador recupera lo que nadie reclamó
pub fn top_up(env: Env, from: Address, amount: i128) -> i128 // cualquiera suma XLM mientras siga abierta
pub fn reopen(env: Env, admin: Address, code: String) -> bool // el creador la rearma con otro código
pub fn amount(env: Env) -> i128
pub fn is_open(env: Env) -> bool
```

`claim` compara el código con el que quedó fijo en el constructor, transfiere todo el saldo al que llama y cierra la bóveda, así que solo se puede abrir una vez. El contrato tiene seis tests en `contracts/vault/src/test.rs`: el código correcto paga, un código equivocado se rechaza y deja la bóveda abierta, el creador puede rescatar lo que nadie reclamó, cualquiera puede sumar XLM mientras esté abierta, `top_up` se rechaza una vez reclamada, y `reopen` la arma de nuevo con otro código que reemplaza al anterior.

Corridas en testnet:

| Paso | Transacción |
| --- | --- |
| Deploy | [`d0251e25…f51e7`](https://stellar.expert/explorer/testnet/tx/d0251e25ea94f24c3bb40147ea6c9a0f73d06f98ad852971154a9022a26f51e7) |
| `claim` (code correcto) | [`9e2478ea…628e9`](https://stellar.expert/explorer/testnet/tx/9e2478ea1049f4d7d2adcf24dc8c5f58b3a7e47379242bc817d1b85a22d628e9) |

La bóveda se opera desde el navegador: la página arma la llamada a `claim` con `@stellar/stellar-sdk`, la simula contra Soroban RPC, le pide a la wallet conectada que firme y la manda.

## `top_up` y `reopen`

Dos funciones más, cada una desplegada en su propia instancia y con su transacción:

| Instancia | Función | Transacciones |
| --- | --- | --- |
| [`CACBSFER7LII3EF7LALZKCOEIBLJ2MZFN7767LTH7V5NUFEFAPJ6EEK`](https://stellar.expert/explorer/testnet/contract/CACBSFER7LII3EF7LALZKCOEIBLJ2MZFN7767LTH7V5NUFEFAPJ6EEK) | `top_up` | [deploy](https://stellar.expert/explorer/testnet/tx/be0eef6334869987b9f52e4bc0520cd5e58309631da80e6ae68be7bb94a3f06e) · [`top_up`](https://stellar.expert/explorer/testnet/tx/4dff47ed03d91adffe95b2cf4228a21925f2b93e079c42a698655ba2763ccdd5) |
| [`CBPAMB67LSJQDLPPFLIZYUNZ4V4RE4VDEFUE54HAL554JCJK7GJTPRJL`](https://stellar.expert/explorer/testnet/contract/CBPAMB67LSJQDLPPFLIZYUNZ4V4RE4VDEFUE54HAL554JCJK7GJTPRJL) | `reopen` | [deploy](https://stellar.expert/explorer/testnet/tx/236f425f2f9f6a4d2a780ea4aa8d630eaaf8bf2b7f71f7b0942253cd7af9fe53) · [`reopen`](https://stellar.expert/explorer/testnet/tx/eb3bbe4f56e252153f4c682633f7c9272e79a7f1b2300e8462b5c1346190133d) |

`top_up` deja que cualquiera sume XLM mientras la bóveda siga abierta y devuelve el total nuevo: en la primera instancia sumó 500 XLM y la dejó en 5.605 XLM. Rechaza montos en cero o negativos y una bóveda ya reclamada. `reopen` deja que el creador ponga un código nuevo y vuelva a armar la bóveda, así el mismo contrato se puede prestar dos veces. Las dos instancias se desplegaron desde una cuenta de testnet nueva fondeada con Friendbot, que es la que firma las llamadas.

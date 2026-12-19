# Demo con transacciones reales en testnet

El Historial de trabajos de la app lee los eventos de este contrato, no datos de diseño.

- Contrato: `CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E`
- Token (SAC propio): `CA3H7CUKIDNTTI57E56CURWJ5PARMRPR55ZYOTMULQGEHJLUAAKGW6QI`
- Cuenta que paga y crea: `GB26UMBVJSR36WFIJJKAT7W2RRLUM75KAUF7ZKOROJFMYGAJGC6WDGHI`
- Explorer: https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E

## Qué se corrió

Dos proyectos de punta a punta: crear la entrega, pagar al contrato, que cada colaborador cobre su parte y cerrar.

### Identidad Coyuyo (entrega #2)

- crear: [93b3498513b6…](https://stellar.expert/explorer/testnet/tx/93b3498513b68bfe7fefd5385301cf5310508947f43c0bf6a803d0432f3d3c0c)
- pagar: [6e9aec516423…](https://stellar.expert/explorer/testnet/tx/6e9aec5164235cc02b0b0f8f0ae1f7f9fb2dce79826a4583f9f57881d5ce2a64)
- cobrarA: [d859656ba1da…](https://stellar.expert/explorer/testnet/tx/d859656ba1da63d395f3dff6ad8f0241cef79cefbf9eba60c41e8951dc2b678f)
- cobrarB: [719b56626ef6…](https://stellar.expert/explorer/testnet/tx/719b56626ef656dfd73158e56cafa9ca9ceb62e2eaf5d0d89d8cddc1b163370e)
- cerrar: [d1f7af952e94…](https://stellar.expert/explorer/testnet/tx/d1f7af952e940b907b3d266d57275a197c92dcb54ffdb11568d9cf4825a51ea6)

### Landing SaltaDev (entrega #3)

- crear: [a16623305126…](https://stellar.expert/explorer/testnet/tx/a16623305126f8626a5a424f6f414925790e53fcc6a92a6516b699dd432d1728)
- pagar: [0d3d7e67f8a5…](https://stellar.expert/explorer/testnet/tx/0d3d7e67f8a5dc1ff642727c219c20ce9b173e4a3e40bca3a689c79ce05a49e7)
- cobrarA: [99750da8b377…](https://stellar.expert/explorer/testnet/tx/99750da8b377ca6302dff15ae775d789b3b9e4d7ec839ed63850262884161c35)
- cobrarB: [56f7eeba3773…](https://stellar.expert/explorer/testnet/tx/56f7eeba3773e7791994a208fbcf9747f41a909142a63477a359835d560947de)
- cerrar: [1b317b38e759…](https://stellar.expert/explorer/testnet/tx/1b317b38e759e253f6a0779c3737343f0919c9d401059df6e6c5f7961ec9b1bc)

## Cómo se reproduce

1. Crear emisor y distribuidor del token, fondeados con friendbot, y emitir el activo `TST`.
2. Desplegar la SAC del activo (`createContract` con `contractExecutableStellarAsset`).
3. Desplegar una instancia nueva del contrato desde el wasm que ya está en la red (`createContractV2` con el hash del wasm y el token como argumento del constructor).
4. Con esa instancia: `create_delivery`, `pay`, `claim` por cada colaborador y `close`.
5. La app lee `getEvents` de ese contrato y arma el historial con el hash de cada transacción.

Las cuentas de prueba son descartables: las llaves quedaron fuera del repo. Nada de esto toca mainnet ni plata real.

# Trato en mainnet

## La visión

Trato tiene que llevar la blockchain al público masivo. El que lo usa es un estudio chico o un freelancer que cobra en dólares y reparte el trabajo entre dos o tres personas: no alguien que ya sabe de cripto. La cadena está para que la plata quede en un contrato y el reparto sea verificable, no para que el usuario aprenda cómo funciona.

Eso ordena las decisiones de producto:

- Lo técnico (red, contrato, hashes) vive en "Detalles técnicos", no en el título de la pantalla ni al lado del saldo.
- Las palabras son las del trabajo, no las de la industria: entrega, reparto, cobrar, cerrar.
- Si algo necesita una explicación de dos párrafos para entender por qué está, no va.

## Android

La app Android es el paso siguiente y se mide con un criterio: que se sienta un producto de punta, no un dashboard vibecodeado con mil cosas. Pocas pantallas, bien resueltas: abrir, cobrar, cerrar. Cada función nueva entra solo si suma a esa sensación de producto terminado; si es una pantalla más para mostrar que el sistema puede hacer algo, no entra.

## Qué falta para mainnet

- Contrato auditado y con los límites de monto definidos.
- Cuenta de tesorería para el USDC real y su política de retiro.
- Reemplazar la red de prueba en la configuración de la app y del worker (hoy todo apunta a testnet).
- Un plan de recuperación: qué pasa si el worker o el proxy de cotización se caen.

Este documento describe el criterio de producto y lo que falta. La implementación de mainnet no está hecha todavía.

/**
 * Modo demo: las entregas que fueron pruebas técnicas no se muestran en la lista de Proyectos ni en
 * el carrusel de Inicio. El contrato no tiene un campo para marcarlas y no se puede borrar nada de
 * la cadena, así que se dejan afuera acá, con una lista escrita a mano y revisada entrega por
 * entrega: no es un filtro por nombre, es una lista cerrada. Cualquier entrega que no esté en esta
 * lista se sigue viendo igual, incluidas las de gente real.
 *
 * Nada se esconde: con "Ver también las de prueba" vuelven a la lista, y cualquier entrega se abre
 * por número en "Abrir entrega" o en el explorador. Está documentado en el README.
 */

export type EntregaDePrueba = { id: number; motivo: string };

export const ENTREGAS_DE_PRUEBA: EntregaDePrueba[] = [
  { id: 1, motivo: "primera corrida del contrato, sin nombre" },
  { id: 2, motivo: "primera corrida del contrato, sin nombre" },
  { id: 3, motivo: "primera corrida del contrato, sin nombre" },
  { id: 6, motivo: "prueba del agente, Café La Casona" },
  { id: 7, motivo: "prueba del agente, Café La Casona" },
  { id: 8, motivo: "prueba del agente, Café La Casona" },
  { id: 9, motivo: "prueba del agente, Café La Casona" },
  { id: 10, motivo: "prueba del agente, Café La Casona" },
  { id: 11, motivo: "prueba del agente, Café La Casona" },
  { id: 12, motivo: "prueba del agente, Café La Casona" },
  { id: 13, motivo: "prueba de firma en el worker" },
  { id: 14, motivo: "prueba de firma en el worker" },
  { id: 15, motivo: "prueba de firma en el worker" },
  { id: 16, motivo: "prueba de firma en el worker" },
  { id: 17, motivo: "copia de la prueba de Café La Casona" },
  { id: 18, motivo: "prueba del pago de 0,01 TST" },
  { id: 19, motivo: "prueba del pago de 0,01 TST" },
  { id: 28, motivo: "prueba de set_splits" },
  { id: 30, motivo: "prueba de creación, sin nombre" },
  { id: 31, motivo: "prueba de creación, sin nombre" },
  { id: 32, motivo: "prueba de creación, sin nombre" },
  { id: 33, motivo: "prueba de creación, sin nombre" },
  { id: 34, motivo: "prueba de creación, sin nombre" },
  { id: 35, motivo: "prueba de creación, sin nombre" },
  { id: 36, motivo: "prueba de creación, sin nombre" },
  { id: 37, motivo: "prueba de creación, sin nombre" },
  { id: 38, motivo: "prueba del link de pago" },
  { id: 39, motivo: "prueba del link de pago" },
  { id: 40, motivo: "prueba del link de pago" },
  { id: 41, motivo: "prueba de pago con wallet" },
  { id: 42, motivo: "prueba de la caída del SDK" },
  { id: 43, motivo: "prueba sin SDK" },
  { id: 44, motivo: "prueba con Albedo como colaborador" },
  { id: 46, motivo: "prueba de wallet externa" },
  { id: 47, motivo: "prueba de crear.html" },
  { id: 48, motivo: "prueba de crear.html" },
  { id: 56, motivo: "prueba de auditoría" },
];

const PRUEBAS = new Set(ENTREGAS_DE_PRUEBA.map((entrega) => entrega.id));

export const CANTIDAD_DE_PRUEBAS = ENTREGAS_DE_PRUEBA.length;

/** Si la entrega es una de las pruebas técnicas de la lista de arriba. */
export function esPrueba(id: number): boolean {
  return PRUEBAS.has(id);
}

/**
 * Cobrar varias entregas seguidas.
 *
 * El contrato paga de a una cuenta por entrega: no hay forma de cobrar dos entregas con una sola
 * firma sin cambiar el contrato. Lo que sí se puede es encadenar los cobros en el orden que
 * conviene y no volver a cobrar lo que ya está cobrado. Esta función es la secuencia, sin React y
 * sin red: recibe el ejecutor y devuelve qué pasó con cada entrega.
 *
 * Reglas:
 *  - antes de cada cobro se pregunta si esa parte ya está cobrada (por si la pestaña quedó vieja);
 *  - un error en una entrega no frena a las demás, salvo que la red no haya confirmado la anterior:
 *    en ese caso se corta, porque no se sabe si salió y no se firma a ciegas.
 */

export type ResultadoLote = {
  id: number;
  estado: "cobrada" | "salteada" | "error" | "sin-confirmar";
  hash?: string;
  mensaje?: string;
};

export type OpcionesLote = {
  /** Devuelve true si esa cuenta ya cobró esa entrega. */
  yaCobrada?: (id: number) => Promise<boolean>;
  /** Se llama después de cada entrega, para pintar el progreso. */
  alAvanzar?: (hecho: number, total: number, ultimo: ResultadoLote) => void;
  /** Un error incierto (la red no confirmó) corta la secuencia. */
  esIncierto?: (error: unknown) => boolean;
};

export async function cobrarEnLote(
  ids: number[],
  ejecutar: (id: number) => Promise<{ hash: string }>,
  opciones: OpcionesLote = {},
): Promise<ResultadoLote[]> {
  const resultados: ResultadoLote[] = [];
  const total = ids.length;
  for (let i = 0; i < ids.length; i += 1) {
    const id = ids[i];
    let resultado: ResultadoLote;
    try {
      if (opciones.yaCobrada && (await opciones.yaCobrada(id))) {
        resultado = { id, estado: "salteada", mensaje: "Ya estaba cobrada." };
      } else {
        const { hash } = await ejecutar(id);
        resultado = { id, estado: "cobrada", hash };
      }
    } catch (error) {
      const mensaje = error instanceof Error ? error.message : "Error desconocido.";
      const incierto = opciones.esIncierto ? opciones.esIncierto(error) : false;
      resultado = { id, estado: incierto ? "sin-confirmar" : "error", mensaje };
      resultados.push(resultado);
      opciones.alAvanzar?.(i + 1, total, resultado);
      if (incierto) return resultados;
      continue;
    }
    resultados.push(resultado);
    opciones.alAvanzar?.(i + 1, total, resultado);
  }
  return resultados;
}

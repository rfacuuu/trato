"use client";

/** El saldo de una cuenta, leído del token del contrato en Stellar testnet. */

import { useEffect, useState } from "react";

import { readBalance } from "@/lib/trato";

export type Saldo = {
  monto: number | null;
  simbolo: string;
  estado: "cargando" | "listo" | "error";
};

export function useSaldo(direccion?: string): Saldo {
  const [saldo, setSaldo] = useState<Saldo>({ monto: null, simbolo: "", estado: "cargando" });

  useEffect(() => {
    if (!direccion) return;
    let vivo = true;
    setSaldo((previo) => ({ ...previo, estado: "cargando" }));
    readBalance(direccion)
      .then((info) => {
        if (vivo) setSaldo({ monto: info.monto, simbolo: info.simbolo, estado: "listo" });
      })
      .catch(() => {
        if (vivo) setSaldo({ monto: null, simbolo: "", estado: "error" });
      });
    return () => {
      vivo = false;
    };
  }, [direccion]);

  return saldo;
}

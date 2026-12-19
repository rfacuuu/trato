"use client";

/**
 * La única línea de estado en vivo del Inicio: una entrega leída del contrato en testnet.
 * No es un proyecto de la lista, es la entrega de prueba del contrato; el texto lo dice y el
 * link lleva al explorer, no a otra pantalla de la app.
 */

import { ExternalLink } from "@wonder-design/icons-react";
import { useEffect, useState } from "react";

import { UsdcMark } from "@/components/marks";
import { EXPLORER_CONTRACT, readDelivery, readToken, type DeliveryView } from "@/lib/trato";

const ESTADO: Record<string, string> = {
  Created: "Esperando pago",
  Paid: "Pagada",
  Closed: "Cerrada",
  Refunded: "Devuelta",
};

export default function ChainStrip() {
  const [delivery, setDelivery] = useState<DeliveryView | null>(null);
  const [moneda, setMoneda] = useState("USDC");

  useEffect(() => {
    readDelivery(1).then(setDelivery).catch(() => setDelivery(null));
    readToken()
      .then((info) => {
        if (info.symbol) setMoneda(info.symbol);
      })
      .catch(() => {
        /* si la cadena no responde queda la del despliegue */
      });
  }, []);

  if (!delivery) return null;

  // price_usdc ya viene con el formato de acá (1.200,00): no hay que retocarlo.
  const monto = "$" + delivery.price_usdc;
  const estado = ESTADO[delivery.status] ?? delivery.status;

  return (
    <a
      className="chain"
      href={EXPLORER_CONTRACT}
      target="_blank"
      rel="noopener"
      title="Abre el contrato en el explorer de Stellar"
    >
      <span className="chain-row">
        <span className="chain-id">Entrega #{delivery.id}</span>
        <span className="chain-amount">
          <UsdcMark size={15} />
          {monto}
        </span>
        <span className={delivery.status === "Closed" ? "chain-state ok" : "chain-state"}>{estado}</span>
        <ExternalLink size={14} />
      </span>
      <span className="chain-note">Del contrato de prueba en Stellar testnet, en {moneda} · se abre en el explorer</span>
    </a>
  );
}

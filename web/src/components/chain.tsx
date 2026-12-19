"use client";

/** The one line of live state that is worth keeping on screen: the demo delivery, read from the chain. */

import { ExternalLink } from "@wonder-design/icons-react";
import { useEffect, useState } from "react";

import { UsdcMark } from "@/components/marks";
import { EXPLORER_CONTRACT, readDelivery, type DeliveryView } from "@/lib/trato";

export default function ChainStrip() {
  const [delivery, setDelivery] = useState<DeliveryView | null>(null);

  useEffect(() => {
    readDelivery(1).then(setDelivery).catch(() => setDelivery(null));
  }, []);

  if (!delivery) return null;

  return (
    <a className="chain" href={EXPLORER_CONTRACT} target="_blank" rel="noopener">
      <span className="chain-id">Entrega #{delivery.id}</span>
      <span className="chain-amount">
        <UsdcMark size={15} />
        {delivery.price_usdc}
      </span>
      <span className={delivery.status === "Closed" ? "chain-state ok" : "chain-state"}>{delivery.status}</span>
      <ExternalLink size={14} />
    </a>
  );
}

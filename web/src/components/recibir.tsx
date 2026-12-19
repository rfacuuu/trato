"use client";

/** Recibir: the collaborator side. Put your Stellar address and read what the contract says is yours. */

import { ArrowDown } from "@wonder-design/icons-react";
import { useEffect, useState } from "react";

import ChainStrip from "@/components/chain";
import { StellarMark } from "@/components/marks";
import { SheetView, useDrawer } from "@/components/sheet-view";
import { hasProxy, storedKey } from "@/lib/demo";
import { claimProgram } from "@/lib/compose";
import { readDelivery, type DeliveryView } from "@/lib/trato";

export default function Recibir({ onFollow }: { onFollow: (question: string) => void }) {
  const [wallet, setWallet] = useState("");
  const [delivery, setDelivery] = useState<DeliveryView | null>(null);
  const drawer = useDrawer();
  const ready = wallet.trim().length >= 6 && !drawer.streaming;

  useEffect(() => {
    readDelivery(1).then(setDelivery).catch(() => setDelivery(null));
  }, []);

  function read() {
    if (!hasProxy() && !storedKey() && delivery) {
      void drawer.show(claimProgram(delivery, wallet));
      return;
    }
    void drawer.run(
      `Mi wallet es ${wallet.trim()}. ¿Qué parte me toca de la entrega #${delivery?.id ?? 1} y ya la cobré?`,
    );
  }

  return (
    <div className="panel">
      <h1 className="screen-title">Recibir</h1>
      <p className="screen-sub">Ponés tu dirección y el contrato te dice qué parte de la entrega es tuya y si ya la cobraste.</p>

      <ChainStrip />

      <label className="field">
        <span>Tu dirección de Stellar</span>
        <div className="field-row">
          <input
            className="mono"
            value={wallet}
            onChange={(event) => setWallet(event.target.value)}
            placeholder="Pegá tu dirección"
            spellCheck={false}
          />
          <span className="unit">
            <StellarMark size={16} />
          </span>
        </div>
      </label>

      <button className="primary-btn" disabled={!ready} onClick={read}>
        <ArrowDown size={18} />
        Ver mi parte
      </button>

      {drawer.content || drawer.streaming || drawer.error ? (
        <SheetView content={drawer.content} streaming={drawer.streaming} error={drawer.error} onFollow={onFollow} />
      ) : null}
    </div>
  );
}

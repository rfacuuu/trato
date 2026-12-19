"use client";

/** Enviar: the admin side. Price, who gets paid and how much, and the deal the model draws. */

import { ArrowUp, Close, Plus } from "@wonder-design/icons-react";
import { useState } from "react";

import { SheetView, useDrawer } from "@/components/sheet-view";
import { UsdcMark } from "@/components/marks";
import { hasProxy, storedKey } from "@/lib/demo";
import { draftProgram } from "@/lib/compose";

type Part = { wallet: string; pct: string };

export default function Enviar({ onFollow }: { onFollow: (question: string) => void }) {
  const [work, setWork] = useState("");
  const [price, setPrice] = useState("");
  const [parts, setParts] = useState<Part[]>([
    { wallet: "", pct: "60" },
    { wallet: "", pct: "40" },
  ]);
  const drawer = useDrawer();

  const total = parts.reduce((sum, part) => sum + (Number(part.pct) || 0), 0);
  const ready = work.trim().length > 0 && Number(price) > 0 && parts.length > 0 && total === 100 && !drawer.streaming;

  function update(index: number, patch: Partial<Part>) {
    setParts((current) => current.map((part, at) => (at === index ? { ...part, ...patch } : part)));
  }

  function build() {
    if (!hasProxy() && !storedKey()) {
      void drawer.show(draftProgram({ work, price, parts }));
      return;
    }
    const split = parts
      .map((part, index) => `${part.wallet.trim() || `Colaborador ${index + 1}`} ${part.pct}%`)
      .join(", ");
    void drawer.run(
      `Armá el trato: ${work.trim()} por ${price} USDC. Reparto: ${split}. Todavía no está en cadena.`,
    );
  }

  return (
    <div className="panel panel-enviar">
      <h1 className="screen-title">Enviar</h1>
      <p className="screen-sub">Armás el trato con el precio y el reparto. El cliente paga al contrato y la plata sale cuando aprobás la entrega.</p>

      <label className="field">
        <span>Trabajo</span>
        <input value={work} onChange={(event) => setWork(event.target.value)} placeholder="Qué trabajo es y para quién" />
      </label>

      <label className="field">
        <span>Precio</span>
        <div className="field-row">
          <input
            inputMode="decimal"
            value={price}
            onChange={(event) => setPrice(event.target.value.replace(/[^0-9.]/g, ""))}
            placeholder="0,00"
          />
          <span className="unit">
            <UsdcMark size={16} />
            USDC
          </span>
        </div>
      </label>

      <div className="field">
        <span>Reparto</span>
        {parts.map((part, index) => (
          <div className="part" key={index}>
            <input
              className="mono"
              value={part.wallet}
              onChange={(event) => update(index, { wallet: event.target.value })}
              placeholder="Dirección de Stellar"
              spellCheck={false}
            />
            <input
              className="pct"
              inputMode="numeric"
              value={part.pct}
              onChange={(event) => update(index, { pct: event.target.value.replace(/[^0-9]/g, "").slice(0, 3) })}
            />
            <span className="pct-sign">%</span>
            {parts.length > 1 ? (
              <button
                className="icon-btn"
                onClick={() => setParts((current) => current.filter((_, at) => at !== index))}
                aria-label="Sacar"
              >
                <Close size={16} />
              </button>
            ) : null}
          </div>
        ))}
        <div className="parts-foot">
          <button className="link-btn" onClick={() => setParts((current) => [...current, { wallet: "", pct: "" }])}>
            <Plus size={16} />
            Sumar
          </button>
          <span className={total === 100 ? "total ok" : "total"}>{total}%</span>
        </div>
      </div>

      <button className="primary-btn" disabled={!ready} onClick={build}>
        <ArrowUp size={18} />
        Armar el trato
      </button>

      {drawer.content || drawer.streaming || drawer.error ? (
        <SheetView content={drawer.content} streaming={drawer.streaming} error={drawer.error} onFollow={onFollow} />
      ) : null}
    </div>
  );
}

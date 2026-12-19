"use client";

/** What used to be loose text in the page: the network, the contract and the model, one tap away. */

import { Card, Copy, ExternalLink } from "@wonder-design/icons-react";
import { useState } from "react";

import { GithubMark, StellarMark, UsdcMark } from "@/components/marks";
import { hasProxy, MODEL, saveKey, storedKey } from "@/lib/demo";
import { CONTRACT_ID, EXPLORER_CONTRACT } from "@/lib/trato";

const REPO = "https://github.com/rfacuuu/trato";

export default function Account({ onClose }: { onClose: () => void }) {
  const proxy = hasProxy();
  const [draft, setDraft] = useState("");
  const [saved, setSaved] = useState(Boolean(storedKey()));
  const connected = proxy || saved;

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(event) => event.stopPropagation()}>
        <div className="sheet-grab" />

        <div className="sheet-row">
          <span className="sheet-k">Red</span>
          <span className="sheet-v row-mark">
            <StellarMark size={16} />
            Stellar testnet
          </span>
        </div>

        <div className="sheet-row">
          <span className="sheet-k">Contrato</span>
          <button className="sheet-v mono copy-row" onClick={() => void navigator.clipboard.writeText(CONTRACT_ID)}>
            {CONTRACT_ID.slice(0, 6)}…{CONTRACT_ID.slice(-6)}
            <Copy size={14} />
          </button>
        </div>

        <div className="sheet-row">
          <span className="sheet-k">Contratos</span>
          <span className="sheet-v row-mark">
            <StellarMark size={16} />
            Stellar Smart Contracts
          </span>
        </div>

        <div className="sheet-row">
          <span className="sheet-k">Moneda</span>
          <span className="sheet-v row-mark">
            <UsdcMark size={16} />
            USDC
          </span>
        </div>

        <div className="sheet-row">
          <span className="sheet-k">Wallet</span>
          <span className="sheet-v row-mark">
            <Card size={16} />
            no conectada
          </span>
        </div>

        <div className="sheet-row">
          <span className="sheet-k">Código</span>
          <a className="sheet-v row-mark link" href={REPO} target="_blank" rel="noopener">
            <GithubMark size={16} />
            rfacuuu/trato
          </a>
        </div>

        <div className="sheet-row">
          <span className="sheet-k">Modelo</span>
          <span className="sheet-v">{connected ? MODEL : "sin conectar"}</span>
        </div>

        {proxy ? null : (
          <div className="keyline">
            <input
              type="password"
              value={draft}
              placeholder="sk-th-…"
              onChange={(event) => setDraft(event.target.value)}
            />
            <button
              className="link-btn"
              onClick={() => {
                saveKey(draft);
                setSaved(Boolean(draft.trim()));
                setDraft("");
              }}
            >
              Guardar
            </button>
          </div>
        )}

        <a className="primary-btn" href={EXPLORER_CONTRACT} target="_blank" rel="noopener">
          <ExternalLink size={18} />
          Ver el contrato
        </a>
      </div>
    </div>
  );
}

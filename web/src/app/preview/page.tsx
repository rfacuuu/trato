"use client";

/**
 * Local preview: renders hand-written OpenUI Lang with the app's library, no model in the loop.
 * It exists so the library can be checked on its own: `npm run dev` and open /preview.
 */

import { TratoMark } from "@/components/marks";
import { Renderer } from "@openuidev/react-lang";

import { library } from "@/lib/library";

const live = `root = Sheet("Entrega #1", [money, split, facts, note, acts], "Leída en vivo del contrato de Trato en testnet", "Closed")
money = Money("En custodia", "150.00 USDC", "cobrado entero, 2 personas")
split = Split("Reparto", [s1, s2])
s1 = Share("Diseñadora", "60%", "90.00 USDC")
s2 = Share("Ilustradora", "40%", "60.00 USDC")
facts = Facts("En cadena", [f1, f2, f3, f4])
f1 = Row("Estado", "Closed", "10000 de 10000 bps cobrados")
f2 = Row("Owner", "GA5FZOIFXWIQJXAZBVHPJGQEZNXEQWIW6DB632RLAMPTBFV3Q6PWOLO3")
f3 = Row("Pagó", "GD2W5EX5RI573NY3WJBDMEMZU7K3VHIYZVR3UE3WOOIQTDADUPHSKGCB")
f4 = Row("Metadata hash", "6a1646a8ba008057e107afd84fa2d1d6fb1c97d3dda60ae3cab3dac34cd5af98")
note = Note("El cliente pagó y las dos personas cobraron su parte. No queda nada en el contrato.", "ok")
acts = Actions([b1, b2])
b1 = Button("Ver el contrato", @OpenUrl("https://stellar.expert/explorer/testnet/contract/CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV"), "secondary")
b2 = Button("Ajustar el reparto", @ToAssistant("Quiero cambiar el reparto"), "ghost")`;

const draft = `root = Sheet("Identidad visual · Café La Casona", [money, split, terms, call, acts], "Trato en borrador, todavía no está en cadena", "draft")
money = Money("Precio", "800.00 USDC", "2 personas en el reparto")
split = Split("Cómo se divide", [s1, s2])
s1 = Share("Vos", "60%", "480.00 USDC")
s2 = Share("Ilustradora", "40%", "320.00 USDC")
terms = Facts("Términos", [t1, t2])
t1 = Row("Entrega", "2026-12-20", "Fecha del brief")
t2 = Row("Brief", "Logo, paleta y tres piezas para redes")
call = Call("create_delivery", "CDCNQ5ID3OT4JNHUNG3KYCOCJH6X7K2JHHXPRXBPX54B36GG7VFQO3NV", ["price: 8000000000", "splits: 6000 / 4000", "metadata_hash: 6a1646a8ba008057e107afd84fa2d1d6fb1c97d3dda60ae3cab3dac34cd5af98"])
acts = Actions([b1, b2])
b1 = Button("Crear el trato", @ToAssistant("Creá el trato en testnet"), "primary")
b2 = Button("Cambiar el reparto", @ToAssistant("Quiero cambiar el reparto"), "secondary")`;

export default function Preview() {
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <TratoMark size={17} />
          <span className="brand-word">Trato</span>
        </div>
        <span className="pill live">preview</span>
      </header>
      <div className="transcript">
        <div className="turn-agent">
          <div className="who">
            <span className="dot" />
            entrega en vivo
          </div>
          <Renderer response={live} library={library} />
        </div>
        <div className="turn-agent">
          <div className="who">
            <span className="dot" />
            trato en borrador
          </div>
          <Renderer response={draft} library={library} />
        </div>
      </div>
    </div>
  );
}

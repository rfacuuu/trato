"use client";

import { Renderer } from "@openuidev/react-lang";
import { useCallback, useEffect, useRef, useState } from "react";

import { library } from "@/lib/library";
import { play } from "@/lib/demo";
import { drawScreen } from "@/lib/screen";

/** A generated screen on its own: used by Enviar and Recibir, outside the chat. */
export function SheetView({
  content,
  streaming,
  error,
  onFollow,
}: {
  content: string;
  streaming: boolean;
  error: string | null;
  onFollow: (question: string) => void;
}) {
  const [toast, setToast] = useState<string | null>(null);
  const slotRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (streaming || !content) return;
    slotRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [streaming, content]);

  const onAction = useCallback(
    (event: unknown) => {
      const action = event as { type?: string; humanFriendlyMessage?: string; params?: Record<string, unknown> };
      if (action.type === "Copy" && action.params?.text) {
        void navigator.clipboard.writeText(String(action.params.text));
        setToast("Copiado");
        window.setTimeout(() => setToast(null), 1600);
        return;
      }
      if (action.type === "open_url" && action.params?.url) {
        window.open(String(action.params.url), "_blank", "noopener");
        return;
      }
      const follow = action.humanFriendlyMessage ?? (action.params?.message as string | undefined);
      if (action.type === "continue_conversation" && follow) onFollow(follow);
    },
    [onFollow],
  );

  return (
    <div className="sheet-slot" ref={slotRef}>
      {error ? (
        <div className="t-error">
          {error}
          <span className="mono">pantalla de ejemplo; revisá la key del modelo</span>
        </div>
      ) : null}
      <Renderer response={content} library={library} isStreaming={streaming} onAction={onAction} />
      {toast ? <div className="toast">{toast}</div> : null}
    </div>
  );
}

/** Same drawing path as the chat, as a single slot that the fixed UI owns. */
export function useDrawer() {
  const [content, setContent] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const show = useCallback(async (program: string) => {
    setError(null);
    setContent("");
    setStreaming(true);
    await play(program, setContent);
    setStreaming(false);
  }, []);

  const run = useCallback(async (question: string) => {
    setError(null);
    setContent("");
    setStreaming(true);
    const message = await drawScreen(question, setContent);
    if (message) setError(message);
    setStreaming(false);
  }, []);

  return { content, streaming, error, run, show };
}

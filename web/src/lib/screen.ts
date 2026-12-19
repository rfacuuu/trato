"use client";

/**
 * One place that asks for a screen and streams it back.
 *
 * The agent view, Enviar and Recibir all draw through here, so the generative path stays the one that
 * already worked: OpenUI Gateway through the Worker proxy or a key pasted in the browser, with the
 * saved screens in src/lib/screens.json as the fallback when there is no model.
 */
import spec from "@/generated/spec.json";

import { promptOptions } from "@/lib/prompt-options";
import { fallbackScreen, generateLive, hasProxy, match, play, storedKey } from "@/lib/demo";
import { CONTRACT_ID, readDelivery } from "@/lib/trato";

async function systemPrompt(): Promise<string> {
  const signatures = Object.entries(
    (spec as { components: Record<string, { signature: string; description: string }> }).components,
  )
    .map(([, value]) => `${value.signature}\n  ${value.description}`)
    .join("\n");
  let delivery: unknown = null;
  let deliveryError: string | null = null;
  try {
    delivery = await readDelivery(1);
  } catch (error) {
    deliveryError = error instanceof Error ? error.message : String(error);
  }
  return [
    promptOptions.preamble ?? "",
    "## Components",
    signatures,
    "## Rules",
    ...(promptOptions.additionalRules as string[]),
    "## Examples",
    ...(promptOptions.examples as string[]),
    "## DATA",
    JSON.stringify(
      { today: new Date().toISOString().slice(0, 10), network: "Stellar testnet", contract_id: CONTRACT_ID, delivery, delivery_error: deliveryError },
      null,
      2,
    ),
  ].join("\n\n");
}

/** Draws one screen. Calls onDelta with the OpenUI Lang as it arrives; returns the model error, if any. */
export async function drawScreen(question: string, onDelta: (soFar: string) => void): Promise<string | null> {
  if (hasProxy() || storedKey()) {
    try {
      const program = await generateLive(question, await systemPrompt(), onDelta);
      if (!program.trim()) throw new Error("el modelo no devolvió una pantalla");
      return null;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      await play(fallbackScreen(question), onDelta);
      return message;
    }
  }
  const screen = match(question);
  const score = screen.words.filter((word) => question.toLowerCase().includes(word)).length;
  await play((score > 0 ? screen.program : fallbackScreen(question)).trim(), onDelta);
  return null;
}

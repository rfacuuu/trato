"use client";

import { defineComponent, useIsStreaming, useTriggerAction } from "@openuidev/react-lang";
import { useState } from "react";
import { z } from "zod";

const COLORS = ["var(--accent)", "#b9a8f0", "#ddd5f7", "#c9bdf0"];

function looksTechnical(value: string) {
  return /^(G|C)[A-Z0-9]{20,}$/.test(value) || /^[0-9a-f]{40,}$/i.test(value);
}

function badgeTone(badge: string) {
  const b = badge.toLowerCase();
  if (/closed|paid|live|done|ok|claim/.test(b)) return "ok";
  if (/draft|pending|waiting|created/.test(b)) return "warn";
  if (/refund|fail|error|expired/.test(b)) return "bad";
  return "";
}

export const Share = defineComponent({
  name: "Share",
  description:
    'One person\'s part of the split, used inside Split. name is the person or role ("You", "Illustrator"). pct is their share with a percent sign ("60%"). amount is their money with the unit ("480.00 USDC").',
  props: z.object({
    name: z.string(),
    pct: z.string(),
    amount: z.string(),
  }),
  component: ({ props }) => (
    <div className="t-share">
      <div className="nm">{props.name}</div>
      <div className="pct">{props.pct}</div>
      <div className="amt">{props.amount}</div>
    </div>
  ),
});

export const Split = defineComponent({
  name: "Split",
  description:
    "How the money divides between the people who did the work. Pass a title and the Share components in contract order; the bar is drawn from their percentages.",
  props: z.object({
    title: z.string(),
    children: z.array(Share.ref),
  }),
  component: ({ props, renderNode }) => {
    const kids = (Array.isArray(props.children) ? props.children : []) as unknown as Array<{
      props?: { pct?: unknown };
    }>;
    const pcts = kids.map((kid) => parseFloat(String(kid?.props?.pct ?? "0").replace(/[^0-9.]/g, "")) || 0);
    const total = pcts.reduce((a, b) => a + b, 0) || 1;
    return (
      <div className="t-split">
        <div className="t-split-title">{props.title}</div>
        <div className="t-split-bar">
          {pcts.map((pct, index) => (
            <span key={index} style={{ width: `${(pct / total) * 100}%`, background: COLORS[index % COLORS.length] }} />
          ))}
        </div>
        <div className="t-split-legend">{renderNode(props.children)}</div>
      </div>
    );
  },
});

export const Money = defineComponent({
  name: "Money",
  description:
    'The headline amount of the screen. label says what it is ("Price", "In escrow", "Paid out"), value is the amount with the unit ("800.00 USDC"), note is optional small print ("2 people on the split").',
  props: z.object({
    label: z.string(),
    value: z.string(),
    note: z.string().optional(),
  }),
  component: ({ props }) => (
    <div className="t-money">
      <div className="lbl">{props.label}</div>
      <div className="val">{props.value}</div>
      {props.note ? <div className="note">{props.note}</div> : null}
    </div>
  ),
});

export const Row = defineComponent({
  name: "Row",
  description:
    'One labelled fact, used inside Facts. label is the key ("Due", "Metadata hash"), value is the text, note is optional small print under it.',
  props: z.object({
    label: z.string(),
    value: z.string(),
    note: z.string().optional(),
  }),
  component: ({ props }) => (
    <div className="t-row">
      <div className="k">{props.label}</div>
      <div className={looksTechnical(props.value) ? "v mono" : "v"}>
        {props.value}
        {props.note ? <span className="note">{props.note}</span> : null}
      </div>
    </div>
  ),
});

export const Facts = defineComponent({
  name: "Facts",
  description:
    "A block of labelled facts: terms of the deal, timestamps, hashes, addresses. Pass a title and Row components.",
  props: z.object({
    title: z.string(),
    children: z.array(Row.ref),
  }),
  component: ({ props, renderNode }) => (
    <div className="t-facts">
      <div className="t-facts-head">{props.title}</div>
      {renderNode(props.children)}
    </div>
  ),
});

export const Steps = defineComponent({
  name: "Steps",
  description:
    "What has to happen next, in order. Pass a title and the steps as short plain sentences, one string each.",
  props: z.object({
    title: z.string(),
    items: z.array(z.string()),
  }),
  component: ({ props }) => (
    <div className="t-steps">
      <div className="t-steps-title">{props.title}</div>
      {props.items.map((item, index) => (
        <div className="t-step" key={index}>
          <span className="n">{index + 1}</span>
          <span>{item}</span>
        </div>
      ))}
    </div>
  ),
});

export const Call = defineComponent({
  name: "Call",
  description:
    'The exact Stellar contract call this deal needs. fn is the contract function name (create_delivery, set_splits, pay, claim, close, refund). contract is the contract id. lines are the arguments, one per line as "name: value" strings, with the values exactly as they go on chain: integer stroops, basis points out of 10000, addresses, hex hash.',
  props: z.object({
    fn: z.string(),
    contract: z.string(),
    lines: z.array(z.string()),
  }),
  component: ({ props }) => {
    const [copied, setCopied] = useState(false);
    const payload = `${props.fn}\n${props.lines.join("\n")}`;
    const short = props.contract.length > 16 ? `${props.contract.slice(0, 5)}…${props.contract.slice(-5)}` : props.contract;
    return (
      <div className="t-call">
        <div className="t-call-head">
          <span className="t-call-fn">{props.fn}</span>
          <span className="t-call-ct">{short}</span>
          <button
            className="t-copy"
            onClick={() => {
              void navigator.clipboard.writeText(payload);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1600);
            }}
          >
            {copied ? "copied" : "copy"}
          </button>
        </div>
        <div className="t-call-body">
          {props.lines.map((line, index) => {
            const at = line.indexOf(":");
            const key = at > 0 ? line.slice(0, at) : "";
            const value = at > 0 ? line.slice(at + 1).trim() : line;
            return (
              <div className="t-call-line" key={index}>
                {key ? <span className="k">{key}</span> : null}
                <span className="v">{value}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  },
});

export const Note = defineComponent({
  name: "Note",
  description:
    "One or two sentences of context or a caveat, when a fact alone is not enough. tone is info (default), ok, warn or bad.",
  props: z.object({
    text: z.string(),
    tone: z.enum(["info", "ok", "warn", "bad"]).optional(),
  }),
  component: ({ props }) => <div className={`t-note ${props.tone && props.tone !== "info" ? props.tone : ""}`}>{props.text}</div>,
});

export const Button = defineComponent({
  name: "Button",
  description:
    'A tap that does something. action is what fires: @ToAssistant("question") to ask something, @Copy(text) to copy text, @OpenUrl(url) to open a link. variant is primary or secondary.',
  props: z.object({
    label: z.string(),
    action: z.any().optional(),
    variant: z.enum(["primary", "secondary", "ghost"]).optional(),
  }),
  component: ({ props }) => {
    const trigger = useTriggerAction();
    const streaming = useIsStreaming();
    return (
      <button
        className={`t-btn ${props.variant ?? "secondary"}`}
        disabled={streaming}
        onClick={() => trigger(props.label, undefined, props.action as never)}
      >
        {props.label}
      </button>
    );
  },
});

export const Actions = defineComponent({
  name: "Actions",
  description: "A row of buttons, last block of a Sheet.",
  props: z.object({
    children: z.array(Button.ref),
  }),
  component: ({ props, renderNode }) => <div className="t-actions">{renderNode(props.children)}</div>,
});

export const Sheet = defineComponent({
  name: "Sheet",
  description:
    "The screen. Every answer is one Sheet: a title, the blocks that answer the question, and the buttons at the end. children is the list of blocks, in the order they read.",
  props: z.object({
    title: z.string(),
    children: z.array(
      z.union([Money.ref, Split.ref, Facts.ref, Steps.ref, Call.ref, Note.ref, Actions.ref, Button.ref]),
    ),
    subtitle: z.string().optional(),
    badge: z.string().optional(),
  }),
  component: ({ props, renderNode }) => {
    const streaming = useIsStreaming();
    return (
      <section className={streaming ? "t-sheet streaming" : "t-sheet"}>
        <header className="t-sheet-head">
          <div className="titles">
            <h2>{props.title}</h2>
            {props.subtitle ? <p>{props.subtitle}</p> : null}
          </div>
          {props.badge ? <span className={`t-badge ${badgeTone(props.badge)}`}>{props.badge}</span> : null}
        </header>
        <div className="t-body">{renderNode(props.children)}</div>
      </section>
    );
  },
});

/** Entry point for `openui generate src/lib/library.ts --spec`, which writes both exports to `src/generated/spec.json`. */
import { createLibrary, defineAction } from "@openuidev/react-lang";
import { z } from "zod";

import {
  Actions,
  Button,
  Call,
  Facts,
  Money,
  Note,
  Row,
  Share,
  Sheet,
  Split,
  Steps,
} from "../components/deal";
import { promptOptions } from "./prompt-options";

const copy = defineAction({
  name: "Copy",
  description: "Copy a piece of text to the clipboard.",
  params: z.object({ text: z.string() }),
});

export const library = createLibrary({
  id: "trato",
  root: "Sheet",
  components: [Sheet, Money, Split, Share, Facts, Row, Steps, Call, Note, Actions, Button],
  actions: [copy],
});

export { promptOptions };

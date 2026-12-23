import { styleText } from "node:util";
import * as p from "@clack/prompts";

function solid(blocks: string) {
  const cells = blocks.replaceAll("█", " ").replaceAll("▀", "▄");
  return styleText("inverse", cells, { validateStream: false });
}

export function greet(stack: string) {
  if (!process.stdout.isTTY) {
    p.intro("antlitz init");
    p.log.info(stack);
    return;
  }

  const greeting = `
████████████████
▀▀▀▀▀▀▀▀▀▀▀▀████
   ██   ██  ████
▄▄▄▄▄▄▄▄▄▄▄▄████
████████████████
████        ████
████████████████   ${styleText("bold", "antlitz")}
████████████████   ${styleText("dim", stack)}
`;
  process.stdout.write(greeting.replace(/[█▀]+/g, solid));
}

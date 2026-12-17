/**
 * A single grandma text, delivered exactly as typed.
 *
 * The comedy is in the order of operations: the announcement came
 * first, the cake second, and the actual engagement is now a small
 * scheduling problem for somebody else to solve before Sunday.
 * Lowercase throughout, apostrophes left wherever she dropped them.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

/** The message itself. One line, well under the 120-character gate. */
function grandmaText(): string {
  const greeting = "honey";
  const announcement = "i told bingo club youre engaged.";
  const confession = "you arent, but mavis brought cake";
  const deadline = "so please find someone by sunday.";
  const signoff = "love gran";
  return [greeting, announcement, confession, deadline, signoff].join(" ");
}

/** Write the entry where the judge expects to find it. */
function deliver(message: string): string {
  const directory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(directory, { recursive: true });
  const destination = resolve(directory, "entry.txt");
  writeFileSync(destination, `${message}\n`, { encoding: "utf8" });
  return destination;
}

const message = grandmaText();
deliver(message);
process.stdout.write(`${message}\n`);

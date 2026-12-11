// Entry: one 3-ingredient home recipe line for the make.fun bounty.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters, not only whitespace.
// Determinism: the line is a fixed constant string; the program reads no input,
// uses no randomness, clock, or network, and writes byte-identical output on every run.
// Ingredients: king oyster mushrooms, salted butter (browned), and fresh thyme.
// Elevating trick: browning the butter until nutty and basting the scored mushrooms in it.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Score thick king oyster mushrooms, sear hard in nutty browned butter with fresh thyme, basting until golden — scallop-tender, steakhouse-rich.";

if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error("entry line fails gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

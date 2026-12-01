// Entry program for the make.fun bounty "The agent builds a game from one prompt".
//
// The entry itself is a post on X carrying a short video (one prompt in, one
// playable browser game out); this program only hands the post's address to
// the grader. It reads POST.json from the repository root, checks that it is
// a JSON object naming an X post address, and writes the exact same bytes to
// /output/POST.json. It then reads the output back and refuses to finish
// unless the bytes match what it read, so two runs always produce identical
// bytes.
//
// Node 22, standard library only. No network, no clock, no environment
// secrets, no files outside the repository.
//
// Local check (the way the grader runs it):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const POST_ADDRESS = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/.*\/status\/\d+$/;

const sourcePath = join(BOT_DIR, "POST.json");
const targetPath = join(OUTPUT_DIR, "POST.json");

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  console.error("POST.json is not valid JSON.");
  process.exit(1);
}

if (typeof parsed !== "object" || parsed === null || typeof (parsed as { url?: unknown }).url !== "string") {
  console.error('POST.json must be an object with a string "url".');
  process.exit(1);
}

const url = (parsed as { url: string }).url;
if (url.includes("<") || url.includes(">")) {
  console.error("POST.json still holds the starter placeholder — replace it with the real post address.");
  process.exit(1);
}
if (!POST_ADDRESS.test(url)) {
  console.error(`POST.json "url" is not an X post address: ${url}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(targetPath, raw);

const written = readFileSync(targetPath);
if (!written.equals(raw)) {
  console.error("The bytes written to /output/POST.json do not match POST.json.");
  process.exit(1);
}

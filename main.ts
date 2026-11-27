// makefun-x-reposts-02 — entry program (Node 22, standard library only).
//
// The entry is the posts themselves: seven posts by @LightYagamgqhc on X, each
// quoting or replying directly to a different post of @makefunai's pool, each
// carrying make.fun (or @makefunai) and the play code makefun-candy-slate-lemur
// in its own words. This program does the one job the bounty asks of it: it
// reads POSTS.json from the repository root, checks its shape, and copies it
// byte for byte to the output directory, where the gate reads it. The house
// reads the posts and their counts from X itself; nothing this program writes
// about the posts is scored.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output. No network, no clock, no files outside the repository:
// the two runs of an entry write the same bytes.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POSTS_FILE = 'POSTS.json';
const MAX_POSTS = 15;

function fail(message: string): never {
  console.error(`x-reposts-02: ${message}`);
  process.exit(1);
}

function isPostAddress(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  // An X post address as the house reads it: https://x.com/<handle>/status/<id>
  // (or the same on twitter.com, with www./mobile. or /i/web/status/ forms).
  return /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([^/]+\/status\/\d+|i\/web\/status\/\d+)$/.test(
    value,
  );
}

const sourcePath = join(BOT_DIR, POSTS_FILE);
let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  fail(`could not read ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be a JSON object of the form {"posts": [...]}');
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > MAX_POSTS) {
  fail(`POSTS.json must name 1 to ${MAX_POSTS} posts, found ${Array.isArray(posts) ? posts.length : 'no list'}`);
}
for (const post of posts) {
  if (!isPostAddress(post)) {
    fail(`not an X post address: ${String(post)}`);
  }
}
// The gate reads a post named twice only once, but a clean list names each
// post exactly once — reject duplicates instead of silently shipping them.
const seen = new Set<string>();
for (const post of posts as string[]) {
  if (seen.has(post)) {
    fail(`post named twice: ${post}`);
  }
  seen.add(post);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outputPath = join(OUTPUT_DIR, POSTS_FILE);
try {
  copyFileSync(sourcePath, outputPath);
} catch (err) {
  fail(`could not copy POSTS.json to ${outputPath}: ${(err as Error).message}`);
}

// Prove the copy is exact: the two runs of an entry must write the same bytes.
const copied = readFileSync(outputPath, 'utf8');
if (copied !== raw) {
  fail(`copied POSTS.json differs from ${sourcePath}`);
}

console.log(`x-reposts-02: copied POSTS.json (${posts.length} posts) to ${outputPath}`);

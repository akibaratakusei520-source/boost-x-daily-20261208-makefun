// Entry program for make.fun "Boost make.fun's newest posts on X"
// (boost-x-daily-20261208-2000). Written in this session for this bounty;
// the entry is the X posts themselves, not this program.
//
// The entry is the X posts themselves: up to four quote/reply posts by
// @akibaradesu, each answering a different @makefunai pool post (id at or
// above the floor post 2129903139817922825) and carrying the @makefunai tag
// plus a make.fun play code. This program does the one mechanical job the
// bounty asks of the repository: hand the house the list of those posts.
// It reads POSTS.json from the repository root, checks it parses as a list
// of one to four post addresses, writes it unchanged into the output
// directory, and exits 0. The house reads the posts and their repost/quote/
// like counts from X itself; nothing else written here is scored.
//
// Run outside the grader's container:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

const raw = readFileSync(source, 'utf8');
const data = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  console.error('POSTS.json must hold a list of 1 to 4 post addresses');
  process.exit(1);
}

for (const address of data.posts) {
  if (typeof address !== 'string' || !/x\.com\/akibaradesu\/status\/\d+/.test(address)) {
    console.error(`not an @akibaradesu post address: ${String(address)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(target, raw);
console.log(`wrote ${target} (${data.posts.length} posts)`);

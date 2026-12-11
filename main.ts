// BTC Tomorrow: The Sharpest One-Line Call (make.fun).
//
// This program writes one BTC/USD close call to entry.txt in the output
// directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when set (locally:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The sentence is a plain string literal below: no network, no files read,
// nothing outside this repository. Before writing, the program refuses to
// run if the sentence would fail the gate (empty, or over 160 characters).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The call: BTC closes Dec 13 at $45,750. The reasoning is the tape, not a
// mood: BTC slid to ~$46,700 on Dec 11 after the Fed's Dec 9 hike and a
// tech/AI selloff spilled into crypto, and the $46,000 options-expiry
// support is the next line in the sand — once it breaks, the flush runs
// one more leg before buyers step back in.
const SENTENCE =
    'BTC closes Dec 13 at $45,750 as the post-Fed-hike tech selloff breaks $46,000 options support and triggers a final flush.';

const MAX_CHARS = 160;

// The bounty judges one line: a newline inside the sentence would split
// the call in two, so refuse it the same way as an empty or over-long one.
if (SENTENCE.includes('\n') || SENTENCE.includes('\r')) {
    process.stderr.write(
        'btc-tomorrow: the sentence must be a single line, no line breaks allowed\n',
    );
    process.exit(1);
}

if (SENTENCE.trim().length === 0 || SENTENCE.length > MAX_CHARS) {
    process.stderr.write(
        'btc-tomorrow: the sentence is ' + SENTENCE.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, SENTENCE, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// sentence above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== SENTENCE) {
    process.stderr.write(
        'btc-tomorrow: read-back mismatch: entry.txt does not match the sentence\n',
    );
    process.exit(1);
}
process.stdout.write(
    'btc-tomorrow: wrote ' + SENTENCE.length + ' characters to ' + entryPath + '\n',
);

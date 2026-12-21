// Longest palindromic substring length, one answer per input line.
//
// The grader places a single test file in the input directory
// (MAKEFUN_INPUT_DIR, default /input) named <id>.in and expects the
// answers in the output directory (MAKEFUN_OUTPUT_DIR, default /output)
// as <id>.out. Every input line ends in LF; the empty piece after the
// final LF is not a line, while empty lines inside the file are lines
// whose answer is 0. Characters are compared exactly as written:
// letter case, spaces and punctuation all count, and since the input
// is printable ASCII the program works directly on the raw bytes.
//
// Each line is solved with Manacher's algorithm in time linear in the
// line's length. That matters for the long, highly repetitive lines
// (thousands of one repeated character, alternating patterns), where
// expanding around every centre is quadratic. Two radius arrays are
// allocated once and grown only when a longer line than any seen so
// far arrives, so the many-short-lines case allocates nothing per line.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// oddRadius[i]  = number of palindromes centred on byte i, i.e. the
//                 widest odd palindrome there spans
//                 [i - oddRadius[i] + 1, i + oddRadius[i] - 1] and its
//                 length is 2 * oddRadius[i] - 1.
// evenRadius[i] = widest even palindrome centred in the gap before
//                 byte i spans [i - evenRadius[i], i + evenRadius[i] - 1]
//                 and its length is 2 * evenRadius[i].
let oddRadius = new Int32Array(0);
let evenRadius = new Int32Array(0);

function ensureCapacity(n: number): void {
  if (oddRadius.length >= n) return;
  oddRadius = new Int32Array(n);
  evenRadius = new Int32Array(n);
}

/** Longest palindromic substring length within bytes[start..end). */
function longestPalindrome(bytes: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n === 0) return 0;
  ensureCapacity(n);
  let best = 1;

  // Odd lengths. [left, right] is the rightmost-reaching odd
  // palindrome found so far (inclusive, line-relative); a centre
  // inside it starts from its mirror's radius instead of from 1.
  let left = 0;
  let right = -1;
  for (let i = 0; i < n; i++) {
    let radius = i > right ? 1 : Math.min(oddRadius[left + right - i], right - i + 1);
    while (
      i - radius >= 0 &&
      i + radius < n &&
      bytes[start + i - radius] === bytes[start + i + radius]
    ) {
      radius++;
    }
    oddRadius[i] = radius;
    if (2 * radius - 1 > best) best = 2 * radius - 1;
    if (i + radius - 1 > right) {
      left = i - radius + 1;
      right = i + radius - 1;
    }
  }
  if (best === n) return best;

  // Even lengths, same idea with the centre in the gap before i.
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let radius = i > right ? 0 : Math.min(evenRadius[left + right - i + 1], right - i + 1);
    while (
      i - radius - 1 >= 0 &&
      i + radius < n &&
      bytes[start + i - radius - 1] === bytes[start + i + radius]
    ) {
      radius++;
    }
    evenRadius[i] = radius;
    if (2 * radius > best) best = 2 * radius;
    if (i + radius - 1 > right) {
      left = i - radius;
      right = i + radius - 1;
    }
  }
  return best;
}

function solve(bytes: Buffer): string {
  const answers: string[] = [];
  let lineStart = 0;
  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] === 10) {
      answers.push(String(longestPalindrome(bytes, lineStart, i)));
      lineStart = i + 1;
    }
  }
  // Spec files end in LF, so lineStart === bytes.length here and there
  // is no extra line. Tolerate a missing final LF by counting the tail.
  if (lineStart < bytes.length) {
    answers.push(String(longestPalindrome(bytes, lineStart, bytes.length)));
  }
  return answers.length === 0 ? "" : answers.join("\n") + "\n";
}

mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(inputDir)) {
  if (!name.endsWith(".in")) continue;
  const bytes = readFileSync(join(inputDir, name));
  writeFileSync(join(outputDir, name.slice(0, -3) + ".out"), solve(bytes));
}

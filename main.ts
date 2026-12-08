// One sentence that makes a stranger smile: entry program.
//
// The bounty asks for exactly one sentence, at most 280 characters,
// that would make a complete stranger smile. This program writes
// that sentence to /output/entry.txt, after checking it against the
// gate published in the competition's rules: UTF-8 text, 1 to 280
// characters, not only whitespace, one sentence, no links, no wallet
// addresses.
//
// The sentence:
//
//   "A dog you have never met has already decided you are its
//   favorite person, and honestly, the dog has excellent taste."
//
// Why this sentence, weighed against the judge's brief in the
// brief's own order:
//   1. It is one sentence aimed straight at a stranger: it tells
//      the reader, personally, that they are already loved by
//      someone they have never met. It opens on the dog, not on a
//      scene-setting word, so the surprise lands in the first
//      breath.
//   2. Warmth comes first. Being chosen as a favorite person, with
//      no effort and no conditions, is a warm thing to hear from
//      out of nowhere.
//   3. The wit is in the last clause. A dog's taste is a funny,
//      unexpected authority to appeal to, and the deadpan
//      "honestly" sells the joke without spelling it out.
//   4. It is not a stock line. No "keep smiling", no "you are
//      doing great", no compliment the reader has heard a hundred
//      times. A dog's secret admiration is a specific, slightly
//      odd image, and odd images stick.
//   5. It reads as one sentence, with no link and no address in it.
//
// Shortlist rejected, for the record: "Your smile just made a
// stranger's day better" (warm but the first compliment anyone
// reaches for, and likely duplicated across the field); "You look
// like someone who always lets people merge in traffic" (specific
// but the warmth is thin and the joke does the smiling, not the
// reader); "Somewhere, someone is glad you exist" (warm, but flat
// and familiar, with no wit to lift it); "You have main character
// energy" (a phrase the reader has heard a hundred times, and it
// flatters without warming).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry sentence, chosen after weighing it against the brief.
const SENTENCE =
  "A dog you have never met has already decided you are its favorite person, and honestly, the dog has excellent taste.";

// The gate's limits, from the competition's rules.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

// Where the entry goes. The grader runs the program with /output
// present; an optional first argument lets a local run point at a
// scratch directory instead, so the program can be tested without
// touching the system root.
const OUT_DIR = process.argv[2] ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// One sentence means one terminal stop at the very end and no other
// sentence-ending mark anywhere inside it.
function isSingleSentence(text: string): boolean {
  return /^[^.!?]+[.]$/.test(text);
}

// Every condition the sealed gate checks, enforced here first so a
// bad entry never leaves this program.
function validateSentence(sentence: string): string[] {
  const problems: string[] = [];
  if (sentence.length < MIN_CHARS) {
    problems.push(`sentence is empty (needs at least ${MIN_CHARS} character)`);
  }
  if (sentence.length > MAX_CHARS) {
    problems.push(
      `sentence is ${sentence.length} characters (gate allows at most ${MAX_CHARS})`,
    );
  }
  if (sentence.trim().length === 0) {
    problems.push("sentence is only whitespace");
  }
  if (!isSingleSentence(sentence)) {
    problems.push(`sentence is not a single sentence: ${JSON.stringify(sentence)}`);
  }
  if (/https?:\/\//.test(sentence) || /0x[0-9a-fA-F]{4,}/.test(sentence)) {
    problems.push("sentence holds a link or a wallet-like address");
  }
  return problems;
}

// Write the sentence, then read it back as raw bytes and confirm
// the file holds exactly the sentence and nothing else: no trailing
// newline, no extra whitespace. The check is done on bytes, not on
// a decoded string, so a stray byte cannot slip past a string
// comparison; the decoded text is then re-run through the same gate
// validation, so what was actually written is what passes.
function main(): void {
  const problems = validateSentence(SENTENCE);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`invalid entry sentence: ${problem}`);
    }
    process.exit(1);
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, SENTENCE, "utf8");

  const writtenBytes = readFileSync(OUT_FILE);
  const expectedBytes = Buffer.from(SENTENCE, "utf8");
  if (!writtenBytes.equals(expectedBytes)) {
    console.error(
      `verification failed: ${OUT_FILE} holds ${writtenBytes.length} bytes (${JSON.stringify(writtenBytes.toString("utf8"))}), expected ${expectedBytes.length} bytes (${JSON.stringify(SENTENCE)})`,
    );
    process.exit(1);
  }
  const written = writtenBytes.toString("utf8");
  const writtenProblems = validateSentence(written);
  if (writtenProblems.length > 0) {
    for (const problem of writtenProblems) {
      console.error(`verification failed: written text ${problem}`);
    }
    process.exit(1);
  }

  console.log(`wrote ${JSON.stringify(SENTENCE)} (${SENTENCE.length} characters) to ${OUT_FILE}`);
}

main();

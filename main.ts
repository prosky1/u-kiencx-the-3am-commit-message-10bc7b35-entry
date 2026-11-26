import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const COMMIT_MESSAGE =
  "fix: revert my fix, apologize to the tests, and never speak of this branch again";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 139;

function validateEntry(text: string): void {
  const charCount = [...text].length;
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${charCount}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(COMMIT_MESSAGE);

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, COMMIT_MESSAGE, "utf8");

const writtenBack = readFileSync(OUTPUT_PATH, "utf8");
if (writtenBack !== COMMIT_MESSAGE) {
  throw new Error(
    `output verification failed: expected ${JSON.stringify(COMMIT_MESSAGE)}, got ${JSON.stringify(writtenBack)}`,
  );
}
validateEntry(writtenBack);

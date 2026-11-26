import { mkdirSync, writeFileSync } from "node:fs";

const COMMIT_LINE =
  "fix: hallucinated a library at 2am, wrote it by 3am, it passes; do not ask how, the hallucination is not reproducible";

function ensureOutputFolderExists(folderPath: string): void {
  mkdirSync(folderPath, { recursive: true });
}

function persistEntryText(destination: string, payload: string): void {
  writeFileSync(destination, payload, "utf8");
}

function assertEntryWithinLimits(candidate: string): void {
  if (candidate.length === 0) {
    throw new Error("entry text must not be empty");
  }
  if (candidate.length > 139) {
    throw new Error(`entry text exceeds 139 characters: got ${candidate.length}`);
  }
  if (candidate.trim() !== candidate) {
    throw new Error("entry text must not have leading or trailing whitespace");
  }
}

function main(): void {
  const outputDir = "/output";
  const outputFile = "/output/entry.txt";
  assertEntryWithinLimits(COMMIT_LINE);
  ensureOutputFolderExists(outputDir);
  persistEntryText(outputFile, COMMIT_LINE);
}

main();

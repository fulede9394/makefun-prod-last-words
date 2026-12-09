// Famous Last Words Before Prod Breaks — a single deadpan line,
// emitted exactly as written, every run.
// Confidence level: inversely proportional to blast radius.
import * as fs from "node:fs";
import * as path from "node:path";

const settings = {
  destinationDir: "/output",
  destinationFile: "entry.txt",
  minLength: 1,
  maxLength: 140,
  utterance:
    "No canary needed: I pushed the untested payment-retry change straight to 100% of prod traffic.",
};

function validate(candidate: string): string {
  const trimmed = candidate.trim();
  if (trimmed.length < settings.minLength) {
    throw new Error("entry must not be blank");
  }
  if (trimmed.length > settings.maxLength) {
    throw new Error(
      `entry is ${trimmed.length} characters; limit is ${settings.maxLength}`,
    );
  }
  if (trimmed.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

function emit(): void {
  const finalText = validate(settings.utterance);
  fs.mkdirSync(settings.destinationDir, { recursive: true });
  const target = path.join(settings.destinationDir, settings.destinationFile);
  fs.writeFileSync(target, finalText + "\n", "utf8");
  console.log(`wrote ${finalText.length} characters to ${target}`);
}

emit();

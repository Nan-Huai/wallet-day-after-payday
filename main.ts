// A wallet reports, in its own voice, where payday went by the next morning.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Payday was yesterday: I held $1,913.23 like royalty; by 9:14 a.m. rent took $1,450, a 'life-changing' ergonomic pillow $189, his brother got $272.60 back — now I guard $1.63 like an heirloom.";

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

// The sealed grader accepts entry.txt only when it is UTF-8, 1-200
// characters, and non-blank. Guard the stricter shape we actually ship:
// exactly one line, no leading or trailing padding, so a stray newline
// or space can never slip into the graded file unnoticed. Each failure
// gets its own message so a broken edit points at the exact problem.
function assertEntryLine(value: string): void {
  if (value.length < 1 || value.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${value.length}`);
  }
  if (!value.trim()) {
    throw new Error("line must not be blank");
  }
  if (value !== value.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(value)) {
    throw new Error("line must be a single line without line breaks");
  }
}

assertEntryLine(line);

const outDir = pickOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`(${line.length} characters)`);

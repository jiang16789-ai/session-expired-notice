// make.fun entry: "Your Session Has Expired: The One-Line Version That Hurts".
// The grader runs this with Node 22 (TypeScript stripped, no dependencies) and reads
// exactly one line back from entry.txt. Nothing here reaches outside the repository:
// one string in, one file out.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate takes a UTF-8 line of 1..199 characters that is not only white space,
// so the notice is kept short and the program checks it before writing.
const NOTICE =
  "Your session has expired. Please log in again. " +
  "Your work is safe now, which is more than we can say for you.";

// The grader mounts /output; the kit's local process driver passes MAKEFUN_OUTPUT_DIR
// instead, and this entry has to work under both.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const bytes = Buffer.byteLength(NOTICE, "utf8");
if (bytes < 1 || bytes > 199 || /[\r\n]/.test(NOTICE)) {
  throw new Error(`refusing to write a ${bytes}-byte line: the gate takes one line of 1..199 bytes`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NOTICE, "utf8");

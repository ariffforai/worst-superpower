import { mkdirSync, writeFileSync } from "node:fs";

// The entry: the grandest superpower made maximally useless.
// Stopping time is the ultimate power; being able to use it only while
// unconscious wastes it completely, and the punch lands on the relatable
// consequence: you still wake up late. One line, pure ASCII, short on
// purpose — the tie-break rewards fewer bytes.
const LINE =
  "I can stop time, but only while I'm asleep, so I wake up exactly as late as ever.";

// Gate: the house scorer requires UTF-8 text of 1 to 140 characters,
// not only whitespace, a single line.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} chars is outside the 1..140 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
// Byte gate: pure ASCII keeps bytes == chars, and the ranking tie-break
// rewards the smaller text, so any non-ASCII byte is a hard failure.
const bytes = Buffer.byteLength(LINE, "utf8");
if (bytes !== chars) {
  throw new Error(`entry is not pure ASCII: ${bytes} bytes vs ${chars} chars`);
}
if (bytes > 140) {
  throw new Error(`entry is ${bytes} bytes, over the 140-byte budget`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${chars} chars / ${bytes} bytes to /output/entry.txt`);

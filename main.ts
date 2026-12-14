import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// A holiday for the message everyone keeps rehearsing instead of sending.
const entry =
  "First-Draft Reply Day: send that text you've rewritten nine times since Tuesday — first version, no polish, before dinner.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== entry) throw new Error("read-back mismatch");
if (back.length < 1 || back.length > 140) throw new Error(`gate: ${back.length} chars`);
console.log(`entry.txt ok: ${back.length} chars`);

// Second-pass guard: name, ritual and today's deadline must all survive.
const required = ["First-Draft Reply Day", "nine times", "Tuesday", "before dinner"];
for (const token of required) {
  if (!back.includes(token)) throw new Error(`missing beat: ${token}`);
}
const colon = back.indexOf(":");
if (colon < 1) throw new Error("holiday name must precede the ritual");
const name = back.slice(0, colon);
const ritual = back.slice(colon + 1).trim();
if (name.split(" ").length > 4) throw new Error("holiday name too long to remember");
if (ritual.length < 40) throw new Error("ritual too thin to celebrate today");
if (back !== back.trim()) throw new Error("entry has outer whitespace");
if (/[ \t]{2,}/.test(back)) throw new Error("entry has double spaces");
console.log(`guard ok: name "${name}", ritual ${ritual.length} chars`);

// Cold-email subject-line formula: name + concrete result + tiny ask.
// Specificity earns the open; the small ask lowers the cost of replying.
const fs = require("node:fs");
const path = require("node:path");

type Slots = { name: string; result: string; peer: string; ask: string };

function fillSubject(s: Slots): string {
  return `${s.name}, ${s.result} for ${s.peer} — worth ${s.ask}?`;
}

const template = "Formula: [Name], [specific result] for [similar team] — worth [tiny ask]?";
const example =
  "Example: " +
  fillSubject({
    name: "Priya",
    result: "31% fewer no-shows in 6 weeks",
    peer: "Bright Dental",
    ask: "a 10-min look",
  });

const entry = `${template}\n${example}`;
const words = entry.split(/\s+/).length;
if (words >= 40 || entry.length > 280) throw new Error("entry too long");

const target = path.join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, entry + "\n");
console.log(words, "words /", entry.length, "chars");

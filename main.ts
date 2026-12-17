import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opener = `SUBJECTS: Quick idea for {{company}} / {{first_name}}, worth 15 min? / Saw {{trigger}} — one fix
Hi {{first_name}} — noticed {{specific_observation}} at {{company}}. Most {{role}}s tell us {{pain}} quietly eats {{cost}} every week.
{{product}} helps teams {{outcome}} without {{usual_tradeoff}}. {{proof: customer + number}}.
`;

const PUNCH = `Open to a 15-minute look Thursday? If it's not useful, I'll close the loop — no 9-email chase.
— {{sender}}
P.S. Not your patch? Point me to the owner and I'll owe you one.

FOLLOW-UP (day 3): {{first_name}}, floating this up — should I send the 2-minute teardown of {{pain}} instead? Reply "send" and it's yours.`;

function validate(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("entry must not be empty");
  if (trimmed.length > 1000) throw new Error(`entry too long: ${trimmed.length}`);
  for (const needle of ["SUBJECTS:", "{{first_name}}", "FOLLOW-UP"]) {
    if (!trimmed.includes(needle)) throw new Error(`missing ${needle}`);
  }
  return trimmed;
}

const entry = validate(opener + PUNCH);
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);

import { Circuit } from "./circuit";
import { History } from "./history";
import { EXAMPLES } from "./examples";
import { truthTable } from "./truthtable";

let failed = 0;
function check(name: string, cond: boolean): void {
  if (!cond) failed++;
  console.log(`  ${cond ? "✓" : "✗"} ${name}`);
}

const half = new Circuit();
EXAMPLES[0].build(half);
half.rebuild();
half.reset();
const before = JSON.stringify(half.serialize());
const t = truthTable(half);
check("Halbaddierer: Tabelle", "rows" in t && t.rows.length === 4);
check("Halbaddierer: Werte", "rows" in t && t.rows.map((r) => r.join("")).join(" ") === "0000 0110 1010 1101");
check("Original bleibt unverändert", JSON.stringify(half.serialize()) === before);

const full = new Circuit();
EXAMPLES[1].build(full);
full.rebuild();
const f = truthTable(full);
check("Volladdierer: 8 Zeilen, Summe stimmt", "rows" in f && f.rows.length === 8 && f.rows.every((r) => r[0] + r[1] + r[2] === r[3] + 2 * r[4]));

check("leer: Hinweis", "error" in truthTable(new Circuit()));
const counter = new Circuit();
EXAMPLES[5].build(counter);
counter.rebuild();
check("sequenziell: Hinweis", "error" in truthTable(counter));

const h = new History();
h.record("a");
h.record("a");
check("nichts zum Rückgängigmachen", h.undo() === null);
h.record("b");
h.record("c");
check("undo", h.undo() === "b" && h.undo() === "a" && h.undo() === null);
check("redo", h.redo() === "b");
h.record("d");
check("neuer Zweig verwirft redo", h.redo() === null && h.undo() === "b");

process.exit(failed ? 1 : 0);

import { Circuit } from "./circuit";
import { Comp } from "./types";

export const MAX_INPUT_BITS = 6;

export type TruthTable = { inputs: string[]; outputs: string[]; rows: number[][] } | { error: string };

/** Probiert alle Eingangsbelegungen an einer Kopie durch – die Schaltung selbst bleibt unberührt. */
export function truthTable(circuit: Circuit): TruthTable {
  const copy = new Circuit();
  copy.load(JSON.parse(JSON.stringify(circuit.serialize())));
  copy.rebuild();
  copy.reset();

  const all = [...copy.comps.values()];
  const visible = (kind: Comp["kind"]) =>
    all.filter((c) => c.kind === kind && !copy.isCompHidden(c.id)).sort((a, b) => a.y - b.y || a.x - b.x);
  const ins = visible("input");
  const outs = visible("output");

  if (!ins.length || !outs.length) return { error: "Dafür braucht die Schaltung mindestens einen Eingang und einen Ausgang." };
  if (all.some((c) => ["dff", "latch", "clock", "ram"].includes(c.kind)) || copy.loopComps.size)
    return { error: "Diese Schaltung hat einen Speicher, Takt oder eine Rückkopplung. Ihr Ausgang hängt von der Vorgeschichte ab, eine Wahrheitstabelle gibt es nur für reine Verknüpfungen." };
  const bits = ins.reduce((n, c) => n + c.width, 0);
  if (bits > MAX_INPUT_BITS) return { error: `Zu viele Eingangsbits (${bits}). Bis ${MAX_INPUT_BITS} Bit bleibt die Tabelle lesbar.` };

  const names = (list: Comp[], fallback: string[]) =>
    list.map((c, i) => c.label.trim() || (list.length <= fallback.length ? fallback[i] : `${fallback[0]}${i}`));

  const rows: number[][] = [];
  for (let n = 0; n < 1 << bits; n++) {
    let shift = bits;
    const values = ins.map((c) => {
      shift -= c.width;
      const v = (n >> shift) & ((1 << c.width) - 1);
      copy.setInputValue(c, v);
      return v;
    });
    rows.push([...values, ...outs.map((o) => (copy.inputValues(o)[0] ?? 0) >>> 0)]);
  }
  return { inputs: names(ins, ["A", "B", "C", "D", "E", "F"]), outputs: names(outs, ["X", "Y", "Z"]), rows };
}

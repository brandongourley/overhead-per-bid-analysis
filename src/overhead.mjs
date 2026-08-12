#!/usr/bin/env node
// Recomputes every table in the README from data/scope_metrics.csv.
// Usage: node src/overhead.mjs [hours_multiplier]   (try 0.5 and 1.5 for the sensitivity band)
// Data dictionary: one row per scope. Dollar columns are uniformly rescaled (see README).
// hours_per_bid_estimate is an operator estimate, not a measurement. count_win_rate is
// wins / bids over a trailing-24-month send cohort with outcomes as of the snapshot.
import { readFileSync } from "node:fs";
const M = Number(process.argv[2] ?? 1);
const rows = readFileSync(new URL("../data/scope_metrics.csv", import.meta.url), "utf8").trim().split(/\r?\n/);
const head = rows[0].split(",");
const data = rows.slice(1).map(l => { const c = l.split(","); const o = {}; head.forEach((h, i) => o[h] = c[i]); return o; });
const RATE = Number(data[0].overhead_rate_per_hour);
console.log("hours multiplier " + M + "  overhead rate $" + RATE + "/hr");
console.log("scope                      bids  wins  rate    cost/win   medGP/win  GP left   GP/OH-hr");
for (const d of data) {
  if (!d.hours_per_bid_estimate) continue;
  const h = Number(d.hours_per_bid_estimate) * M;
  const rate = Number(d.count_win_rate);
  const costToWin = h * RATE / rate;
  const medGP = Number(d.median_gp_per_win);
  const gpLeft = medGP - costToWin;
  const gph = Number(d.total_gp_from_wins) / (Number(d.bids_24mo) * h);
  console.log(
    d.scope.padEnd(26) + String(d.bids_24mo).padStart(5) + String(d.wins_24mo).padStart(6) +
    ((rate * 100).toFixed(1) + "%").padStart(7) + ("$" + Math.round(costToWin).toLocaleString()).padStart(11) +
    ("$" + Math.round(medGP).toLocaleString()).padStart(11) + ((gpLeft < 0 ? "-$" : "$") + Math.round(Math.abs(gpLeft)).toLocaleString()).padStart(10) +
    ("$" + Math.round(gph).toLocaleString()).padStart(9)
  );
}
console.log("\nA scope covers its own pre-production cost only while GP/OH-hr exceeds the overhead rate.");

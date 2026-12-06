import { test } from "node:test";
import assert from "node:assert/strict";
import { ZONES, zoneAt } from "./dive.js";
import { PALETTE, SPRITES } from "./sprites.js";

test("the diver enters every zone at its starting depth", () => {
  for (const zone of ZONES) assert.equal(zoneAt(zone.from), zone, `${zone.name} is never reached`);
  assert.equal(zoneAt(1_000_000), ZONES.at(-1));
});

test("every zone's creature can be drawn", () => {
  for (const { name, creature } of ZONES) {
    const rows = SPRITES[creature];
    assert.ok(rows, `${name}: no sprite "${creature}"`);
    for (const row of rows) {
      assert.equal(row.length, rows[0].length, `${creature}: ragged row "${row}"`);
      for (const ch of row) assert.ok(ch === "." || PALETTE[ch], `${creature}: no colour for "${ch}"`);
    }
  }
});

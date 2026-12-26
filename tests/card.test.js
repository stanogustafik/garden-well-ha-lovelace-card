import assert from "node:assert/strict";
import test from "node:test";

import { discover, esc, layoutWell, num } from "../garden-well-card.js";

const entity = (entity_id, translation_key, device_id, platform = "well_management") => ({
  entity_id,
  translation_key,
  device_id,
  platform,
});

const hass = {
  entities: Object.fromEntries(
    [
      entity("sensor.a", "status", "well1"),
      entity("sensor.b", "status", "well2"),
      entity("sensor.r", "reservoir_state", "tank"),
      entity("sensor.s", "stored", "tank"),
      entity("sensor.x", "status", "other", "something_else"),
    ].map((item) => [item.entity_id, item]),
  ),
  states: {
    "sensor.a": { state: "pumping", attributes: { reservoir_id: "R" } },
    "sensor.b": { state: "pumping", attributes: { reservoir_id: null } },
    "sensor.r": { state: "full", attributes: { reservoir_id: "R" } },
  },
};

test("finds wells and their reservoirs", () => {
  const wells = discover(hass);
  assert.deepEqual(
    wells.map((well) => [well.status, well.reservoir?.stored]),
    [
      ["sensor.a", "sensor.s"],
      ["sensor.b", undefined],
    ],
  );
  assert.equal(discover(hass, ["well2"]).length, 1);
  assert.deepEqual(discover({ states: {} }), []);
});

test("reads numbers", () => {
  assert.equal(num({ state: "7.1" }), 7.1);
  assert.equal(num(0), 0);
  for (const value of [undefined, null, "", { state: "unknown" }]) assert.equal(num(value), null);
});

test("escapes text", () => {
  assert.equal(esc(`<b a="1">&'`), "&lt;b a=&quot;1&quot;&gt;&amp;&#39;");
});

test("places levels in order and keeps labels apart", () => {
  for (const values of [
    { level: 7.1, start: 6.69, stop: 4.5, max: 7.19, depth: null },
    { level: 1, start: 5, stop: 4.9, max: 5.5, depth: 30 },
    { level: 0.2, start: 0.6, stop: 0.1, max: 40, depth: null },
  ]) {
    const y = layoutWell(values);
    assert.ok(y.max < y.start && y.start < y.stop);
    assert.ok(y.max >= 98 && y.stop <= 246);
    assert.ok(y.stopLabel - y.startLabel >= 14.9);
    assert.ok(y.stopLabel <= 228);
  }
});

test("works without any level", () => {
  const y = layoutWell({ level: null, start: null, stop: null, max: null, depth: null });
  assert.equal(y.level, null);
  assert.equal(y.startLabel, null);
});

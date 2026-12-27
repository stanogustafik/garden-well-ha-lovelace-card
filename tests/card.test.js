import assert from "node:assert/strict";
import test from "node:test";

import {
  consumerState,
  discover,
  entityName,
  esc,
  layoutWell,
  num,
  settingsLevel,
  shortNames,
  tapRuns,
} from "../garden-well-card.js";

const entity = (entity_id, translation_key, device_id, platform = "well_management") => ({
  entity_id,
  translation_key,
  device_id,
  platform,
});

const attributes = (system_id) => ({ state: "x", attributes: { system_id } });
const hass = {
  entities: Object.fromEntries(
    [
      entity("sensor.a", "status", "well1"),
      entity("sensor.b", "status", "well2"),
      entity("sensor.c", "status", "lonely"),
      entity("sensor.r", "reservoir_state", "tank"),
      entity("sensor.s", "stored", "tank"),
      entity("sensor.rain", "reservoir_state", "rain"),
      entity("sensor.rs", "outlet_status", "rain"),
      entity("sensor.x", "status", "other", "something_else"),
    ].map((item) => [item.entity_id, item]),
  ),
  states: {
    "sensor.a": attributes("S1"),
    "sensor.b": attributes("S1"),
    "sensor.c": attributes("S2"),
    "sensor.r": attributes("S1"),
    "sensor.rain": attributes("S3"),
  },
};
const shown = (devices) =>
  discover(hass, devices).map(({ well, reservoir }) => [well?.device, reservoir?.device]);

test("finds every kind of system", () => {
  assert.deepEqual(shown(), [
    ["well1", "tank"],
    ["well2", "tank"],
    ["lonely", undefined],
    [undefined, "rain"],
  ]);
  assert.deepEqual(discover({ states: {} }), []);
});

test("shows only chosen devices", () => {
  assert.deepEqual(shown(["well2"]), [["well2", "tank"]]);
  assert.deepEqual(shown(["well2", "tank"]), [["well2", "tank"]]);
  assert.deepEqual(shown(["tank"]), [
    ["well1", "tank"],
    ["well2", "tank"],
  ]);
  assert.deepEqual(shown(["rain"]), [[undefined, "rain"]]);
});

test("settings are basic unless chosen otherwise", () => {
  assert.equal(settingsLevel({}), "basic");
  assert.equal(settingsLevel({ show_settings: false }), "none");
  assert.equal(settingsLevel({ settings: "all" }), "all");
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

test("names lose only the words they share", () => {
  assert.deepEqual(shortNames(["Garden lawn", "Garden hedge left"]), ["lawn", "hedge left"]);
  assert.deepEqual(shortNames(["Garden", "Garden lawn"]), ["Garden", "Garden lawn"]);
  assert.deepEqual(shortNames(["Garden lawn"]), ["Garden lawn"]);
  assert.deepEqual(shortNames([]), []);
});

test("an open valve without water is suspicious only after a while", () => {
  const changed = "2026-07-01T12:00:00Z";
  const at = (state, flows, seconds = 0) =>
    consumerState({ state, last_changed: changed }, flows, Date.parse(changed) + seconds * 1000);
  assert.equal(at("off", true), "closed");
  assert.equal(at("closing", true), "closed");
  assert.equal(at("on", true), "spraying");
  assert.equal(at("open", undefined), "spraying");
  assert.equal(at("open", false, 59), "waiting");
  assert.equal(at("on", false, 61), "dry");
  const paused = "2026-07-01T12:10:00Z";
  const open = { state: "on", last_changed: changed };
  assert.equal(consumerState(open, false, Date.parse(paused) + 5000, paused), "waiting");
  assert.equal(at("unavailable", true), "unavailable");
  assert.equal(consumerState(undefined, true, 0), "unavailable");
});

test("consumers are named without their device", () => {
  const name = (friendly_name, entry, device) =>
    entityName(
      {
        entities: { "switch.a": { device_id: "d", ...entry } },
        devices: { d: device },
        states: { "switch.a": { attributes: { friendly_name } } },
      },
      "switch.a",
    );
  const device = { name: "Sprinklers" };
  assert.equal(name("Sprinklers Back lawn", {}, device), "Back lawn");
  assert.equal(name("Sprinklers Back lawn", { name: "Back lawn" }, device), "Back lawn");
  assert.equal(name("Watering: drip", {}, { name: "x", name_by_user: "Watering" }), "Drip");
  assert.equal(name("Small lawn", {}, device), "Small lawn");
  assert.equal(name("Sprinklers", {}, device), "Sprinklers");
  assert.equal(name("Sprinklersystem", {}, device), "Sprinklersystem");
  assert.equal(name("Lawn", { device_id: null }, undefined), "Lawn");
  assert.equal(entityName({ states: {} }, "switch.b"), "switch.b");
});

test("water without an open valve comes from the tap", () => {
  const now = Date.parse("2026-07-01T12:00:00Z");
  const old = "2026-07-01T11:00:00Z";
  assert.equal(tapRuns(["closed", "unavailable"], [old, old], true, now), true);
  assert.equal(tapRuns(["closed", "spraying"], [old, old], true, now), false);
  assert.equal(tapRuns(["closed"], [old], false, now), false);
  assert.equal(tapRuns(["closed"], [old], undefined, now), false);
  assert.equal(tapRuns(["closed"], ["2026-07-01T11:59:50Z"], true, now), false);
});

test("a known depth is drawn to scale from the ground", () => {
  const y = layoutWell({ level: 11.5, start: 6.76, stop: 4.5, max: 7.26, depth: 11.5 });
  assert.equal(y.level, 104);
  assert.ok(Math.abs((246 - y.stop) / 142 - 4.5 / 11.5) < 1e-9);
});

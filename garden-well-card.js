/**
 * Garden Well Card: shows and tunes the Well Management integration.
 * No dependencies and no build step. All control logic is in the integration.
 */

const VERSION = "0.4.0";
const DOMAIN = "well_management";

const TEXTS = {
  en: {
    title: "Garden",
    empty: "No water system found. Install the Well Management integration and add your water source.",
    loading: "Waiting for Home Assistant to start",
    pumping: "pumping",
    ready: "on, idle",
    running: "running",
    off: "off",
    unavailable: "unavailable",
    pump: "Pump",
    max: "max 24 h",
    start: "ON above",
    stop: "OFF below",
    until: "until",
    level: "Level",
    startsAt: "starts at",
    wouldOn: "Would turn the pump on",
    wouldOff: "Would turn the pump off",
    settings: "Settings",
    control: "Control",
    mode: "Pumping mode",
    start_level: "Start level",
    start_offset: "Start below 24 h maximum by",
    stop_level: "Stop level",
    min_spread: "Minimum gap",
    economy_reserve: "Economy reserve",
    rest_start: "Rest from",
    rest_end: "Rest until",
    reset_fault: "Reset fault",
    today: "Water today",
    confirmActive:
      "The integration will now switch the pump. Have you turned off your other automations for it?",
    failed: "The change was not saved.",
    dry: "Dry",
    enough: "Water OK",
    byFloats: "Controlled by the floats",
    suspect: "Suspect",
    contradict: "The level sensors contradict each other",
    ignored: "Ignored",
    lost: "Unavailable",
    signals: { level: "numeric sensor", low: "low float", high: "high float" },
    ignore_level: "Ignore numeric sensor",
    ignore_low: "Ignore low float",
    ignore_high: "Ignore high float",
    outlet_control: "Outlet pump control",
    lowWater: "Low water",
    locked: "No water: sprinklers and valves are kept closed",
    tap: "Tap",
    below: (depth) => `≈ ${depth} m below ground`,
    depth: "depth",
    alarm: "Low water alarm",
    alarm_margin: "Alarm above stop level by",
    alarm_volume: "Alarm below",
    close_consumers: "Close consumers when empty",
    noLimit: "0 L means no limit by the reserve",
    open: "open",
    closed: "closed",
    noFlow: "no flow",
    openOf: (open, all) => `open ${open} of ${all}`,
    more: (count) => `${count} more`,
    less: "Show less",
    form: {
      title: "Title",
      devices: "Wells and reservoirs to show (all if empty)",
      sensors: "Sensors under the title",
      consumers: "Water consumers (from the integration if empty)",
      consumer_tap: "Tapping a consumer",
      toggle: "Opens or closes it",
      details: "Shows its details",
      settings: "Settings on the card",
      none: "None",
      basic: "Basic: pumping mode and broken sensors",
      all: "All, including levels and control",
    },
  },
  sk: {
    title: "Záhrada",
    empty: "Nenašiel sa žiadny vodný systém. Nainštalujte integráciu Well Management a pridajte svoj zdroj vody.",
    loading: "Čaká sa na spustenie Home Assistantu",
    pumping: "čerpá",
    ready: "zapnuté, stojí",
    running: "beží",
    off: "vypnuté",
    unavailable: "nedostupné",
    pump: "Čerpadlo",
    max: "max 24 h",
    start: "ZAP nad",
    stop: "VYP pod",
    until: "do",
    level: "Hladina",
    startsAt: "zapne sa pri",
    wouldOn: "Zaplo by čerpadlo",
    wouldOff: "Vyplo by čerpadlo",
    settings: "Nastavenia",
    control: "Riadenie",
    mode: "Režim čerpania",
    start_level: "Hladina zapnutia",
    start_offset: "Zapnúť pod 24 h maximom o",
    stop_level: "Hladina vypnutia",
    min_spread: "Najmenší rozostup",
    economy_reserve: "Zásoba pre šetrný režim",
    rest_start: "Oddych od",
    rest_end: "Oddych do",
    reset_fault: "Zrušiť poruchu",
    today: "Voda dnes",
    confirmActive:
      "Integrácia bude odteraz spínať čerpadlo. Máte vypnuté ostatné automatizácie, ktoré ho ovládajú?",
    failed: "Zmena sa neuložila.",
    dry: "Sucho",
    enough: "Voda OK",
    byFloats: "Riadi sa plavákmi",
    suspect: "Podozrivý",
    contradict: "Snímače hladiny si odporujú",
    ignored: "Ignoruje sa",
    lost: "Nedostupný",
    signals: { level: "číselný snímač", low: "spodný plavák", high: "horný plavák" },
    ignore_level: "Ignorovať číselný snímač",
    ignore_low: "Ignorovať spodný plavák",
    ignore_high: "Ignorovať horný plavák",
    outlet_control: "Riadenie výstupného čerpadla",
    lowWater: "Málo vody",
    locked: "Bez vody: zavlažovače a ventily ostávajú zatvorené",
    tap: "Kohútik",
    below: (depth) => `≈ ${depth} m pod zemou`,
    depth: "hĺbka",
    alarm: "Alarm pri nedostatku vody",
    alarm_margin: "Alarm nad hladinou vypnutia o",
    alarm_volume: "Alarm pod",
    close_consumers: "Zatvoriť spotrebiče bez vody",
    noLimit: "0 L znamená bez obmedzenia zásobou",
    open: "otvorené",
    closed: "zatvorené",
    noFlow: "netečie voda",
    openOf: (open, all) => `otvorené ${open} z ${all}`,
    more: (count) => `Ďalšie: ${count}`,
    less: "Zobraziť menej",
    form: {
      title: "Názov",
      devices: "Zobrazené studne a nádrže (všetky, ak je prázdne)",
      sensors: "Senzory pod názvom",
      consumers: "Spotrebiče vody (z integrácie, ak je prázdne)",
      consumer_tap: "Ťuknutie na spotrebič",
      toggle: "Otvorí alebo zatvorí ho",
      details: "Zobrazí podrobnosti",
      settings: "Nastavenia v karte",
      none: "Žiadne",
      basic: "Základné: režim čerpania a chybné snímače",
      all: "Všetky vrátane hladín a riadenia",
    },
  },
};

const texts = (language) => TEXTS[String(language || "en").slice(0, 2)] || TEXTS.en;

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ESCAPES[c]);

const shorten = (text, length) =>
  text.length > length ? `${text.slice(0, length - 1).trimEnd()}…` : text;

const known = (state) =>
  state && state.state !== "unavailable" && state.state !== "unknown" ? state : undefined;

/** Return a finite number from a state object or value, or null. */
export const num = (value) => {
  const raw = value !== null && typeof value === "object" ? value.state : value;
  if (raw === null || raw === undefined || raw === "") return null;
  const result = Number(raw);
  return Number.isFinite(result) ? result : null;
};

/** Find what to draw: one view per well, or per reservoir that has no well. */
export function discover(hass, devices) {
  const byDevice = new Map();
  for (const entity of Object.values(hass.entities || {})) {
    if (entity.platform !== DOMAIN || !entity.device_id) continue;
    if (!byDevice.has(entity.device_id)) {
      byDevice.set(entity.device_id, { device: entity.device_id });
    }
    byDevice.get(entity.device_id)[entity.translation_key] = entity.entity_id;
  }
  const parts = [...byDevice.values()];
  const system = (entityId) => hass.states[entityId]?.attributes.system_id;
  const wells = parts.filter((part) => part.status);
  const reservoirs = parts.filter((part) => part.reservoir_state);
  const views = wells.map((well) => ({
    well,
    reservoir: reservoirs.find(
      (item) => system(item.reservoir_state) && system(item.reservoir_state) === system(well.status),
    ),
  }));
  for (const reservoir of reservoirs) {
    if (!views.some((view) => view.reservoir === reservoir)) views.push({ reservoir });
  }
  return views.filter(
    ({ well, reservoir }) =>
      !devices?.length ||
      devices.includes(well?.device) ||
      (devices.includes(reservoir?.device) &&
        !wells.some((item) => devices.includes(item.device))),
  );
}

/** Return which settings the card shows: none, basic or all. */
export const settingsLevel = (config) =>
  config.settings ?? (config.show_settings === false ? "none" : "basic");

const SHOWN_CONSUMERS = 5;
// A pump needs a moment before water flows through a valve that was just opened.
const FLOW_DELAY = 60000;
// Water still runs for a moment after a valve closed. That is not the tap.
const TAP_DELAY = 15000;

/** Return the name of an entity without the name of its device. */
export function entityName(hass, entityId) {
  const entry = hass.entities?.[entityId];
  const device = hass.devices?.[entry?.device_id];
  const name = entry?.name || hass.states[entityId]?.attributes.friendly_name || entityId;
  for (const prefix of [device?.name_by_user, device?.name]) {
    if (!prefix || !name.toLowerCase().startsWith(prefix.toLowerCase())) continue;
    const rest = name.slice(prefix.length);
    // Only whole words count, and an entity named like its device keeps the name.
    const short = rest.replace(/^[\s:–-]+/, "");
    if (short && short !== rest) return short[0].toUpperCase() + short.slice(1);
  }
  return name;
}

/** Drop the words that all names start with, so that the rest fits on the card. */
export function shortNames(names) {
  const words = names.map((name) => name.trim().split(/\s+/));
  let common = 0;
  while (
    words.length > 1 &&
    words.every((item) => item.length > common + 1 && item[common] === words[0][common])
  ) {
    common += 1;
  }
  return words.map((item) => item.slice(common).join(" "));
}

const OPEN = ["waiting", "spraying", "dry"];

/** Return whether water must be leaving through a tap, because no valve is open. */
export function tapRuns(kinds, changes, flows, now) {
  return (
    flows === true &&
    !kinds.some((kind) => OPEN.includes(kind)) &&
    changes.every((time) => !(now - new Date(time).getTime() < TAP_DELAY))
  );
}

/** Return what a valve does: unavailable, closed, waiting, spraying or dry. */
export function consumerState(state, flows, now, stopped) {
  if (!known(state)) return "unavailable";
  if (!["on", "open", "opening"].includes(state.state)) return "closed";
  if (flows !== false) return "spraying";
  // Pumps with a pressure switch also pause while a valve stays open.
  const since = Math.max(new Date(state.last_changed).getTime(), new Date(stopped || 0).getTime());
  return now - since < FLOW_DELAY ? "waiting" : "dry";
}

const WELL_TOP = 98;
const GROUND = 104;
const WELL_BOTTOM = 246;

/** Place levels and their labels in the drawing so that labels do not overlap. */
export function layoutWell({ level, start, stop, max, depth }) {
  const highest = Math.max(level ?? 0, start ?? 0, stop ?? 0, max ?? 0);
  const isKnown = Boolean(depth && depth >= highest);
  const scale = isKnown ? depth : highest * 1.2 || 1;
  // A known depth counts from the ground, so the drawing is to scale.
  const top = isKnown ? GROUND : WELL_TOP;
  const y = (value) =>
    value === null || value === undefined
      ? null
      : WELL_BOTTOM - (Math.max(value, 0) / scale) * (WELL_BOTTOM - top);
  const result = { level: y(level), start: y(start), stop: y(stop), max: y(max) };
  result.startLabel = start === null ? null : Math.min(Math.max(result.start + 4, isKnown ? 160 : 146), 208);
  result.stopLabel =
    stop === null
      ? null
      : Math.min(Math.max(result.stop + 4, (result.startLabel ?? 131) + 15), 223);
  return result;
}

function morphChildren(from, to) {
  const before = [...from.childNodes];
  // Nodes move out of the new tree below, so its live list cannot be used.
  const after = [...to.childNodes];
  after.forEach((next, index) => {
    const old = before[index];
    if (!old) from.appendChild(next);
    else if (old.nodeName !== next.nodeName) old.replaceWith(next);
    else if (old.nodeType === Node.TEXT_NODE) {
      if (old.data !== next.data) old.data = next.data;
    } else morph(old, next);
  });
  before.slice(after.length).forEach((old) => old.remove());
}

/** Make an existing element equal to a new one while keeping what is unchanged. */
function morph(from, to) {
  const focused = from.getRootNode().activeElement;
  for (const { name } of [...from.attributes]) {
    // Only the user opens and closes the settings.
    if (name !== "open" && !to.hasAttribute(name)) from.removeAttribute(name);
  }
  for (const { name, value } of [...to.attributes]) {
    if (from.getAttribute(name) !== value) from.setAttribute(name, value);
  }
  morphChildren(from, to);
  // Never change a field while the user is editing it.
  if (from !== focused && (from.localName === "input" || from.localName === "select")) {
    const value =
      from.localName === "select"
        ? from.querySelector("option[selected]")?.value
        : from.getAttribute("value");
    if (from.type === "checkbox") from.checked = to.hasAttribute("checked");
    else if (value !== undefined && value !== null && from.value !== value) from.value = value;
  }
}

const STYLE = `
:host { display: block; }
ha-card { overflow: hidden; color: var(--primary-text-color); }
header { padding: 16px 16px 4px; }
h2 { margin: 0; font-size: var(--ha-card-header-font-size, 22px); font-weight: 400; line-height: 1.3; }
.chips { display: flex; flex-wrap: wrap; gap: 2px 14px; margin-top: 4px; }
.chips button { all: unset; cursor: pointer; font-size: 13px; line-height: 24px; color: var(--secondary-text-color); }
.chips b { font-weight: 500; color: var(--primary-text-color); }
.status { padding: 10px 16px 0; line-height: 1.4; }
.status b { font-weight: 500; }
.status small { display: block; font-size: 13px; color: var(--secondary-text-color); }
.status.problem b { color: var(--error-color, #db4437); }
.empty { padding: 16px; line-height: 1.5; color: var(--secondary-text-color); }
svg { display: block; width: 100%; max-width: 560px; margin: 0 auto; }
.scene { background: linear-gradient(transparent 33.3%, #3f7d3a 33.3% 35.4%, #3a2b20 35.4% 65%, #2e2219 65%); }
svg text { font-size: 11px; fill: #f2ece6; font-family: inherit; }
svg text.sky { fill: var(--primary-text-color); font-size: 13px; }
svg text.sky.sub { fill: var(--secondary-text-color); font-size: 11px; }
svg text.big { font-size: 18px; }
svg text.dim { fill: #d3c7bc; }
.hole { fill: #14100d; stroke: #8d847b; stroke-width: 3; }
.water { fill: #2676ad; transition: transform 1s ease; }
.guess { opacity: .55; }
.water.low { fill: #c62f2f; }
svg text.low { fill: #ff8a80; }
.tap { fill: none; stroke: #c9b37a; stroke-width: 6; stroke-linejoin: round; }
.tap.thin { stroke-width: 3; stroke-linecap: round; }
.stream { fill: none; stroke: #5cc4ff; stroke-width: 4; stroke-dasharray: 5 2; animation: stream .35s linear infinite; }
.splash { fill: none; stroke: #8fd6ff; stroke-width: 2; stroke-linecap: round; animation: splash .7s ease-out infinite; }
@keyframes stream { to { stroke-dashoffset: -7; } }
@keyframes splash { from { opacity: 1; transform: scale(.5); } to { opacity: 0; transform: scale(1.15); } }
.pipe { fill: none; stroke: #7b858d; stroke-width: 4; }
.flow { fill: none; stroke: #5cc4ff; stroke-width: 4; stroke-dasharray: 7 5; animation: flow .7s linear infinite; }
.spray { fill: none; stroke: #5cc4ff; stroke-width: 2; stroke-dasharray: 3 4; animation: flow .5s linear infinite; }
.device { fill: #aab3ba; }
.device.on { fill: #ffc24d; }
.mark { stroke: #ffc24d; stroke-width: 1.5; stroke-dasharray: 4 2; }
.mark.max { stroke: #fff; stroke-width: 1; stroke-dasharray: none; }
.garden { box-sizing: border-box; max-width: 560px; margin: 0 auto; padding-bottom: 12px; background: #2e2219; color: #f2ece6; }
.consumers { display: grid; align-items: start; }
.consumer { all: unset; box-sizing: border-box; cursor: pointer; padding: 0 3px 6px; min-width: 0; text-align: center; font-size: 12px; line-height: 1.25; -webkit-touch-callout: none; user-select: none; touch-action: manipulation; }
.consumer svg { width: 48px; margin-bottom: 4px; }
.consumer span { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow-wrap: anywhere; }
.consumer small { display: block; font-size: 11px; color: #d3c7bc; }
.consumer circle { fill: #14100d; stroke: #8d847b; stroke-width: 2.5; }
.consumer .head { fill: #aab3ba; }
.consumer.spraying circle, .consumer.waiting circle { stroke: #5cc4ff; }
.consumer.spraying small, .consumer.waiting small { color: #8fd6ff; }
.consumer.dry circle { stroke: #ffa53d; }
.consumer.dry small { color: #ffb965; }
.consumer.unavailable, .consumer.busy { opacity: .5; }
.expand { all: unset; box-sizing: border-box; cursor: pointer; display: block; width: 100%; min-height: 40px; padding: 10px 16px 0; text-align: center; font-size: 13px; color: #d3c7bc; }
.row small { display: block; font-size: 12px; color: var(--secondary-text-color); }
.float { fill: #6b625a; }
.float.on { fill: #57c7a0; }
[data-more] { cursor: pointer; }
[data-more]:focus-visible, button:focus-visible, summary:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
@keyframes flow { to { stroke-dashoffset: -12; } }
@media (prefers-reduced-motion: reduce) { .flow, .spray, .stream, .splash { animation: none; } .water { transition: none; } }
details { padding: 0 16px; border-top: 1px solid var(--divider-color); }
summary { cursor: pointer; padding: 14px 0; }
summary span { float: right; color: var(--secondary-text-color); }
.row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; }
.row span:first-child { min-width: 0; }
.row .field { display: flex; align-items: center; gap: 6px; flex: none; color: var(--secondary-text-color); }
input, select { font: inherit; font-size: 16px; color: var(--primary-text-color); background: var(--secondary-background-color); border: 1px solid var(--divider-color); border-radius: 8px; padding: 8px; box-sizing: border-box; min-height: 40px; }
input[type=number] { width: 92px; text-align: right; }
.reset { font: inherit; width: calc(100% - 32px); margin: 12px 16px; min-height: 44px; cursor: pointer; border: 0; border-radius: 8px; color: #fff; background: #b3261e; }
.notices { padding: 8px 16px 0; font-size: 14px; line-height: 1.5; }
.notices:empty { display: none; }
.notices .bad { color: var(--error-color, #db4437); }
input[type=checkbox] { width: 22px; height: 22px; min-height: 0; accent-color: var(--primary-color); }
.ring { stroke: #8d847b; stroke-width: 1; opacity: .5; }
.house { fill: #6e6259; }
.roof { fill: #99503f; }
.error { padding: 0 0 12px; color: var(--error-color, #db4437); }
`;

const WELL_SETTINGS = [
  "control",
  "mode",
  "start_offset",
  "start_level",
  "stop_level",
  "min_spread",
  "alarm",
  "alarm_margin",
  "economy_reserve",
  "rest_start",
  "rest_end",
];
const IGNORE_SETTINGS = ["ignore_level", "ignore_low", "ignore_high"];

class GardenWellCard extends (globalThis.HTMLElement ?? class {}) {
  static getConfigForm() {
    const labels = texts(document.documentElement.lang).form;
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        {
          name: "devices",
          selector: {
            device: {
              multiple: true,
              filter: { integration: DOMAIN },
            },
          },
        },
        { name: "sensors", selector: { entity: { multiple: true } } },
        {
          name: "consumers",
          selector: {
            entity: { multiple: true, filter: { domain: ["switch", "valve", "input_boolean"] } },
          },
        },
        {
          name: "consumer_tap",
          default: "toggle",
          selector: {
            select: {
              mode: "dropdown",
              options: ["toggle", "details"].map((value) => ({ value, label: labels[value] })),
            },
          },
        },
        {
          name: "settings",
          default: "basic",
          selector: {
            select: {
              mode: "dropdown",
              options: ["none", "basic", "all"].map((value) => ({ value, label: labels[value] })),
            },
          },
        },
      ],
      computeLabel: (schema) => labels[schema.name],
    };
  }

  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    for (const key of ["devices", "sensors", "consumers"]) {
      if (config[key] !== undefined && !Array.isArray(config[key])) {
        throw new Error(`"${key}" must be a list`);
      }
    }
    if (config.settings !== undefined && !["none", "basic", "all"].includes(config.settings)) {
      throw new Error('"settings" must be none, basic or all');
    }
    if (!["toggle", "details", undefined].includes(config.consumer_tap)) {
      throw new Error('"consumer_tap" must be toggle or details');
    }
    this._config = config;
    this._seen = undefined;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  getCardSize() {
    return 7;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  connectedCallback() {
    if (this.shadowRoot) return;
    this.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = STYLE;
    this._card = document.createElement("ha-card");
    this.shadowRoot.append(style, this._card);
    this._card.addEventListener("click", (event) => this._onClick(event));
    this._card.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      if (!event.target.matches?.("svg [data-more]")) return;
      event.preventDefault();
      this._onClick(event);
    });
    this._card.addEventListener("change", (event) => this._onChange(event));
    this._card.addEventListener("pointerdown", (event) => this._onPress(event));
    for (const name of ["pointerup", "pointerleave", "pointercancel"]) {
      this._card.addEventListener(name, () => clearTimeout(this._hold));
    }
    this._card.addEventListener("contextmenu", (event) => {
      if (event.target.closest("[data-consumer]")) event.preventDefault();
    });
    this._render();
  }

  disconnectedCallback() {
    clearTimeout(this._hold);
    clearTimeout(this._recheck);
  }

  // --- Events ---------------------------------------------------------------

  _onClick(event) {
    const reset = event.target.closest("[data-reset]");
    if (reset) {
      this._call("button", "press", reset.dataset.reset, {});
      return;
    }
    if (event.target.closest("[data-expand]")) {
      this._expanded = !this._expanded;
      this._refresh();
      return;
    }
    const consumer = event.target.closest("[data-consumer]")?.dataset.consumer;
    if (consumer) {
      if (this._held) this._held = false;
      else if (this._config.consumer_tap === "details") this._showMore(consumer);
      else this._toggle(consumer);
      return;
    }
    const entityId = event.target.closest("[data-more]")?.dataset.more;
    if (entityId) this._showMore(entityId);
  }

  /** Holding a consumer always shows its details. */
  _onPress(event) {
    clearTimeout(this._hold);
    this._held = false;
    const consumer = event.target.closest("[data-consumer]")?.dataset.consumer;
    if (!consumer) return;
    this._hold = setTimeout(() => {
      this._held = true;
      this._showMore(consumer);
    }, 500);
  }

  async _toggle(entityId) {
    const state = this._state(entityId);
    this._busy ??= new Set();
    // A second tap while the first is on its way would undo it.
    if (!known(state) || this._busy.has(entityId)) return;
    this._busy.add(entityId);
    this._refresh();
    const domain = entityId.split(".")[0];
    const isOpen = ["on", "open", "opening"].includes(state.state);
    const [open, close] =
      domain === "valve" ? ["open_valve", "close_valve"] : ["turn_on", "turn_off"];
    await this._call(domain, isOpen ? close : open, entityId, {});
    this._busy.delete(entityId);
    this._refresh();
  }

  _refresh() {
    this._seen = undefined;
    this._render();
  }

  _showMore(entityId) {
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        detail: { entityId },
        bubbles: true,
        composed: true,
      }),
    );
  }

  _onChange(event) {
    const field = event.target;
    const { set: entityId, key } = field.dataset;
    if (!entityId) return;
    const value = field.value;
    const domain = entityId.split(".")[0];
    if (domain === "switch") {
      const wanted = field.checked;
      this._call(domain, wanted ? "turn_on" : "turn_off", entityId, {}, () => {
        field.checked = !wanted;
      });
      return;
    }
    const restore = () => {
      field.value = this._hass.states[entityId]?.state ?? "";
    };
    if (value === "" || !field.checkValidity()) {
      field.reportValidity();
      restore();
      return;
    }
    if (key.endsWith("control") && value === "active" && !confirm(this._t.confirmActive)) {
      restore();
      return;
    }
    const [service, data] = {
      select: ["select_option", { option: value }],
      number: ["set_value", { value: Number(value) }],
      time: ["set_value", { time: value }],
    }[domain];
    this._call(domain, service, entityId, data, restore);
  }

  async _call(domain, service, entityId, data, onError) {
    this._error = false;
    try {
      await this._hass.callService(domain, service, { entity_id: entityId, ...data });
    } catch (err) {
      // Home Assistant shows the reason itself.
      this._error = true;
      onError?.();
    }
    this._refresh();
  }

  // --- Rendering ------------------------------------------------------------

  _render() {
    const hass = this._hass;
    if (!hass || !this._config || !this._card) return;
    this._t = texts(hass.locale?.language || hass.language);
    const views = discover(hass, this._config.devices);
    const watched = this._watched(views).map((id) => hass.states[id]);
    const seen = [hass.entities, hass.devices, hass.locale, hass.formatEntityState, ...watched];
    if (
      this._seen?.length === seen.length &&
      seen.every((item, index) => item === this._seen[index])
    ) {
      return;
    }
    this._seen = seen;
    clearTimeout(this._recheck);
    const next = document.createElement("template");
    next.innerHTML = `${this._header()}${
      views.length
        ? views.map((view, index) => this._view(view, index === views.length - 1)).join("")
        : `<div class="empty">${esc(this._t.empty)}</div>`
    }`;
    morphChildren(this._card, next.content);
  }

  _watched(views) {
    const ids = [...(this._config.sensors || []), ...(this._config.consumers || [])];
    for (const view of views) ids.push(...this._ownConsumers(view));
    for (const { well = {}, reservoir = {} } of views) {
      for (const { device, ...entities } of [well, reservoir]) ids.push(...Object.values(entities));
      for (const id of [well.status, reservoir.outlet_status]) {
        ids.push(this._state(id)?.attributes.switch);
      }
    }
    return ids.filter(Boolean);
  }

  /** Return the consumers that the integration knows for a system. */
  _ownConsumers({ well, reservoir }) {
    const source = this._state(reservoir ? reservoir.reservoir_state : well?.status);
    return source?.attributes.consumers || [];
  }

  _state(entityId) {
    return entityId ? this._hass.states[entityId] : undefined;
  }

  _name(entityId) {
    return this._state(entityId)?.attributes.friendly_name || entityId;
  }

  _format(state, value) {
    return this._hass.formatEntityState?.(state, value) ?? value ?? state.state;
  }

  _number(value, digits) {
    const language = this._hass.locale?.language || "en";
    return new Intl.NumberFormat(language, {
      minimumFractionDigits: digits === 2 ? 2 : 0,
      maximumFractionDigits: digits,
    }).format(value);
  }

  _header() {
    const chips = (this._config.sensors || [])
      .filter((id) => this._state(id))
      .map(
        (id) =>
          `<button data-more="${esc(id)}">${esc(this._name(id))} <b>${esc(
            this._format(this._state(id)),
          )}</b></button>`,
      )
      .join("");
    return `<header><h2>${esc(this._config.title || this._t.title)}</h2><div class="chips">${chips}</div></header>`;
  }

  _view({ well, reservoir }, isLast) {
    // Consumers chosen in the card belong to no system, so they go below the last one.
    const chosen = this._config.consumers;
    const ids = chosen?.length ? (isLast ? chosen : []) : this._ownConsumers({ well, reservoir });
    const garden = this._garden(well, reservoir, ids);
    const resets = [well?.reset_fault, reservoir?.outlet_reset_fault].filter((id, index) => {
      const status = [well?.status, reservoir?.outlet_status][index];
      return id && this._state(id) && this._state(status)?.attributes.fault;
    });
    const buttons = resets.map(
      (id) =>
        `<button class="reset" data-reset="${esc(id)}">${esc(this._t.reset_fault)}${
          resets.length > 1 ? `: ${esc(this._name(id))}` : ""
        }</button>`,
    );
    return `<section>${this._summary(well, reservoir)}
      <div class="notices">${this._notices(well)}${this._notices(reservoir)}${this._locked(well, reservoir)}</div>
      <div>${buttons.join("")}</div>
      ${this._scene(well, reservoir, garden)}
      <div>${garden ? garden.html : ""}</div>
      <div>${this._settings(well, reservoir)}</div></section>`;
  }

  _device(part) {
    const device = this._hass.devices?.[part?.device];
    return device?.name_by_user || device?.name || "";
  }

  /** Tell which sensors need attention. */
  _notices(place) {
    if (!place) return "";
    const t = this._t;
    const status = this._state(place.status);
    const info = (status || this._state(place.reservoir_state))?.attributes || {};
    const name = this._device(place);
    const list = (signals) => signals.map((signal) => t.signals[signal]).join(", ");
    const lines = [];
    const suspects = info.suspects || [];
    if (suspects.length > 1) lines.push(["bad", t.contradict]);
    else if (suspects.length) lines.push(["bad", `${t.suspect}: ${list(suspects)}`]);
    if (info.lost?.length) lines.push(["bad", `${t.lost}: ${list(info.lost)}`]);
    if (info.ignored?.length) lines.push(["", `${t.ignored}: ${list(info.ignored)}`]);
    if (this._isLow(place)) lines.push(["bad", t.lowWater]);
    if (info.level && info.decided_by === "floats") lines.push(["", t.byFloats]);
    return lines
      .map(([kind, text]) => `<div class="${kind}">${esc(name)}: ${esc(text)}</div>`)
      .join("");
  }

  _isLow(place) {
    return this._state(place?.low_water)?.state === "on";
  }

  _locked(well, reservoir) {
    const source = this._state(reservoir ? reservoir.reservoir_state : well?.status);
    return source?.attributes.consumers_locked
      ? `<div class="bad">${esc(this._t.locked)}</div>`
      : "";
  }

  _summary(well, reservoir) {
    const t = this._t;
    const name = this._device(well || reservoir);
    // Without a well the pump behind the reservoir is the main topic, if there is one.
    const status =
      this._state(well?.status) ||
      this._state(reservoir?.outlet_status) ||
      this._state(reservoir?.reservoir_state);
    if (!known(status)) {
      return `<div class="status"><b>${esc(name)}</b><small>${esc(t.loading)}</small></div>`;
    }
    const info = status.attributes;
    const details = [];
    const start = num(this._state(well?.effective_start));
    if (["well_recovering", "well_too_low", "level_low"].includes(status.state)) {
      if (info.water_level != null && start !== null) {
        details.push(
          `${t.level} ${this._number(info.water_level, 2)} m, ${t.startsAt} ${this._number(start, 2)} m`,
        );
      }
    }
    if (info.until) {
      const time = new Intl.DateTimeFormat(this._hass.locale?.language || "en", {
        hour: "numeric",
        minute: "2-digit",
        timeZone:
          this._hass.locale?.time_zone === "server" ? this._hass.config?.time_zone : undefined,
      }).format(new Date(info.until));
      details.push(`${t.until} ${time}`);
    }
    const control = this._state(well?.control || reservoir?.outlet_control);
    if (control?.state === "monitor") {
      let note = this._format(control);
      const pump = this._state(info.switch)?.state;
      if (info.pump_should_be_on === true && pump === "off") note += `: ${t.wouldOn}`;
      if (info.pump_should_be_on === false && pump === "on") note += `: ${t.wouldOff}`;
      details.push(note);
    }
    const problem = [well?.problem, reservoir?.problem].some(
      (id) => this._state(id)?.state === "on",
    );
    return `<div class="status${problem ? " problem" : ""}"><b>${esc(name)}: ${esc(
      this._format(status),
    )}</b><small>${details.map(esc).join("<br>")}</small></div>`;
  }

  /** Describe a pump. Without a switch only the meters tell what it does. */
  _pump(info, statusId, pumpingId, movingText) {
    const t = this._t;
    const state = this._state(info.switch);
    const isOn = known(state) ? state.state === "on" : undefined;
    const moving = this._state(pumpingId)?.state === "on";
    const parts = [];
    if (moving) parts.push(movingText);
    else if (info.switch && isOn === undefined) parts.push(t.unavailable);
    else parts.push(info.switch && isOn ? t.ready : t.off);
    const flow = num(info.flow_rate);
    const power = num(info.power_draw);
    if (power !== null) parts.push(`${this._number(power, 0)} W`);
    return {
      moving,
      flow,
      name: info.switch ? this._name(info.switch) : t.pump,
      text: parts.join(" · "),
      target: info.switch || info.flow || info.power || statusId,
      flowTarget: info.flow || statusId,
    };
  }

  /** Draw the consumers and the pipe that leads to them. */
  _garden(well, reservoir, wanted) {
    const t = this._t;
    const ids = wanted.filter((id) => this._state(id));
    if (!ids.length) return null;
    const pumping = known(this._state(reservoir ? reservoir.outlet_pumping : well?.pumping));
    const flows = pumping ? pumping.state === "on" : undefined;
    const names = shortNames(ids.map((id) => entityName(this._hass, id)));
    const now = Date.now();
    const all = ids.map((id, index) => ({
      id,
      name: names[index],
      full: this._name(id),
      kind: consumerState(this._state(id), flows, now, pumping?.last_changed),
    }));
    const isOpen = (item) => OPEN.includes(item.kind);
    const tap = tapRuns(
      all.map((item) => item.kind),
      ids.map((id) => this._state(id).last_changed),
      flows,
      now,
    );
    if (all.some((item) => item.kind === "waiting") || (flows && !tap && !all.some(isOpen))) {
      clearTimeout(this._recheck);
      this._recheck = setTimeout(() => this._refresh(), 5000);
    }
    // The order never changes, so nothing moves away under a finger.
    const shown = this._expanded ? all : all.slice(0, SHOWN_CONSUMERS);
    const columns = Math.min(all.length, SHOWN_CONSUMERS);
    const center = (index) => ((index + 0.5) * 390) / columns;
    const first = shown.slice(0, columns);
    const busy = first.findIndex((item) => item.kind === "spraying");
    const drops = first
      .map(
        (item, index) =>
          `<path class="${item.kind === "spraying" ? "flow" : "pipe"}" d="M${center(index)} 14V30"/>`,
      )
      .join("");
    const words = {
      closed: t.closed,
      waiting: t.open,
      spraying: t.open,
      dry: t.noFlow,
      unavailable: t.unavailable,
    };
    const buttons = shown.map(
      (item) => `<button class="consumer ${item.kind} ${this._busy?.has(item.id) ? "busy" : ""}" data-consumer="${esc(
        item.id,
      )}" aria-pressed="${isOpen(item)}" title="${esc(item.full)}" aria-label="${esc(
        `${item.full}: ${words[item.kind]}`,
      )}">
        <svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22"/><path class="head" d="M21 40V27h-3v-4h12v4h-3v13z"/><g>${
          item.kind === "spraying"
            ? '<path class="spray" d="M24 21q-5 -9 -13 -4M24 21q-2 -13 -8 -12M24 21v-14M24 21q2 -13 8 -12M24 21q5 -9 13 -4"/>'
            : ""
        }</g></svg><span>${esc(item.name)}</span><small>${esc(words[item.kind])}</small></button>`,
    );
    const rest = all.length - SHOWN_CONSUMERS;
    const summary = t.openOf(all.filter(isOpen).length, all.length);
    const html = `<div class="garden"><svg viewBox="0 0 390 30">
        <path class="pipe" d="M${busy < 0 ? "378 0V14" : `${center(busy)} 14`}H${center(0)}"/>
        <g>${busy < 0 ? "" : `<path class="flow" d="M378 0V14H${center(busy)}"/>`}</g>
        <g>${drops}</g></svg>
      <div class="consumers" style="grid-template-columns:repeat(${columns},1fr)">${buttons.join("")}</div>
      <div>${
        rest > 0
          ? `<button class="expand" data-expand aria-expanded="${Boolean(this._expanded)}">${esc(
              `${this._expanded ? t.less : t.more(rest)} · ${summary}`,
            )}</button>`
          : ""
      }</div></div>`;
    return { html, tap };
  }

  /** Draw the pipe from a pump to the garden, with a tap if there are consumers. */
  _outlet(start, moving, garden) {
    const kind = moving ? "flow" : "pipe";
    if (!garden) return `<path class="${kind}" d="${start}H366"/>`;
    const pipe = garden.tap
      ? `<path class="pipe" d="M330 92H378V268"/><path class="flow" d="${start}H330V73"/>`
      : `<path class="${kind}" d="${start}H378V268"/>`;
    return `<g>${pipe}</g><g><title>${esc(this._t.tap)}</title>
      <path class="tap" d="M330 90V70H350V79"/><path class="tap thin" d="M330 68V61M322 61H338"/>
      <g>${
        garden.tap
          ? `<path class="stream" d="M350 80V104"/><path class="splash" style="transform-origin:350px 104px" d="M343 103q-4 -7 -10 -5M357 103q4 -7 10 -5M346 101l-5 -9M354 101l5 -9"/>`
          : ""
      }</g></g>`;
  }

  _more(entityId, label) {
    if (!entityId) return "";
    return `data-more="${esc(entityId)}" role="button" tabindex="0" aria-label="${esc(label)}"`;
  }

  _scene(well, reservoir, garden) {
    const id = esc((well || reservoir).device);
    return `<svg class="scene" viewBox="0 22 390 246">
      <defs>
        <clipPath id="w-${id}"><rect x="${well && !reservoir ? 51.5 : 33.5}" y="${WELL_TOP}" width="${well && !reservoir ? 127 : 37}" height="${WELL_BOTTOM - WELL_TOP}"/></clipPath>
        <clipPath id="r-${id}"><rect x="197.5" y="127.5" width="85" height="81"/></clipPath>
      </defs>
      <g>${well ? this._drawWell(well, reservoir, id, garden) : this._drawHouse()}</g>
      <g>${reservoir ? this._drawReservoir(reservoir, id, garden) : ""}</g>
    </svg>`;
  }

  _drawWell(well, reservoir, id, garden) {
    const t = this._t;
    const status = this._state(well.status);
    const info = status?.attributes || {};
    // A well that is its own storage is drawn wide, and its pump serves the garden.
    const [x, width, labelX] = reservoir ? [32, 40, 82] : [50, 130, 192];
    const middle = x + width / 2;
    const level = num(info.water_level);
    const at = {
      level,
      start: num(this._state(well.effective_start)),
      stop: num(this._state(well.stop_level)),
      max: num(this._state(well.max_level)),
    };
    const y = layoutWell({ ...at, depth: num(info.height) });
    const pump = this._pump(info, well.status, well.pumping, t.pumping);
    const hasPump = Boolean(info.switch || info.flow || info.power);
    const line = (value, name) =>
      value === null
        ? ""
        : `<path class="mark ${name}" d="M${x} ${value.toFixed(1)}h${width + 4}"/>`;
    const label = (value, words, position) =>
      value === null
        ? ""
        : `<text class="dim" x="${labelX}" y="${position.toFixed(1)}">${esc(words)} ${this._number(value, 2)}</text>`;
    // Floats alone tell only whether there is water.
    const guess = info.dry === true ? 0.04 : info.reached === true ? 0.85 : 0.5;
    const blind = level === null;
    const surface = blind ? WELL_BOTTOM - (WELL_BOTTOM - WELL_TOP) * guess : y.level;
    // Some water stays visible, or nothing would be left to turn red.
    const fill = this._isLow(well) ? Math.min(surface, WELL_BOTTOM - 10) : surface;
    let levelText = "–";
    if (!blind) levelText = `${this._number(level, 2)} m`;
    else if (typeof info.dry === "boolean") levelText = info.dry ? t.dry : t.enough;
    const stored = num(known(this._state(well.stored)));
    const pipe = (moving) =>
      reservoir
        ? `<path class="${moving ? "flow" : "pipe"}" d="M${middle} 222V88H214V136"/>`
        : this._outlet(`M${middle} 222V92`, moving, garden);
    const isLow = this._isLow(well);
    const depth = num(info.height);
    const under = !blind && depth !== null && depth >= level ? depth - level : null;
    const rings = reservoir
      ? ""
      : [128, 158, 188, 218].map((ring) => `<path class="ring" d="M${x} ${ring}h${width}"/>`).join("");
    return `<g ${this._more(info.level || well.status, `${t.level} ${levelText}`)}>
        <rect class="hole" x="${x}" y="${WELL_TOP - 4}" width="${width}" height="${WELL_BOTTOM - WELL_TOP + 6}"/>
        <g clip-path="url(#w-${id})"><rect class="water ${blind ? "guess" : ""} ${isLow ? "low" : ""}" x="${x}" y="0" width="${width}" height="300" style="transform:translateY(${fill.toFixed(1)}px)"/></g>
        <g>${rings}</g>
        <g>${line(y.max, "max")}</g><g>${line(y.start, "")}</g><g>${line(y.stop, "")}</g>
        <text class="big ${isLow ? "low" : ""}" x="${labelX}" y="${under === null ? 130 : 127}">${esc(levelText)}${
          stored === null ? "" : ` · ${this._number(stored, 0)} L`
        }</text>
        <g>${
          under === null
            ? ""
            : `<text class="dim" x="${labelX}" y="142">${esc(t.below(this._number(under, 1)))}</text>
          <text class="dim" x="${x}" y="262">${esc(t.depth)} ${this._number(depth, 1)} m</text>`
        }</g>
        <g>${label(at.start, t.start, y.startLabel)}</g>
        <g>${label(at.stop, t.stop, y.stopLabel)}</g>
        <g>${label(at.max, t.max, 243)}</g>
      </g>
      <g>${
        hasPump
          ? `<g>${pipe(pump.moving)}</g>
        <g>${reservoir || garden ? "" : this._sprinklers(pump.moving)}</g>
        <g ${this._more(pump.target, `${pump.name} ${pump.text}`)}>
          <rect class="device ${pump.moving ? "on" : ""}" x="${middle - 7}" y="214" width="14" height="25" rx="4"/>
          <rect x="8" y="26" width="172" height="36" fill="transparent"/>
          <text class="sky" x="16" y="42">${esc(shorten(pump.name, 22))}</text>
          <text class="sky sub" x="16" y="58">${esc(pump.text)}</text>
        </g>
        <g>${this._flow(pump, 16)}</g>`
          : garden && !reservoir
            ? pipe(false)
            : ""
      }</g>`;
  }

  _drawHouse() {
    return `<rect class="house" x="22" y="58" width="92" height="46"/>
      <path class="roof" d="M12 60L68 28L124 60Z"/>
      <path class="pipe" d="M121 60V140H196"/>`;
  }

  _sprinklers(running) {
    return [322, 364]
      .map(
        (x) =>
          `<path stroke="#aab3ba" stroke-width="4" d="M${x} 104v-9"/><g>${
            running
              ? `<path class="spray" d="M${x} 93q-12 -20 -26 -3M${x} 93q-7 -27 -15 -22M${x} 93q7 -27 15 -22M${x} 93q12 -20 26 -3"/>`
              : ""
          }</g>`,
      )
      .join("");
  }

  /** Write the flow right above its pipe. */
  _flow(pump, x) {
    if (pump.flow === null) return "";
    const text = `${this._number(pump.flow, 1)} L/min`;
    return `<g ${this._more(pump.flowTarget, text)}><text class="sky big" x="${x}" y="78">${text}</text></g>`;
  }

  _drawReservoir(reservoir, id, garden) {
    const t = this._t;
    const state = this._state(reservoir.reservoir_state);
    const info = state?.attributes || {};
    const outlet = this._state(reservoir.outlet_status)?.attributes;
    const stored = num(known(this._state(reservoir.stored)));
    const guess = { full: 0.85, partial: 0.45, empty: 0.04, conflict: 0.45 }[state?.state];
    const share = stored === null ? guess : stored / (info.volume || 1);
    // The pipe to the garden passes on the right.
    const room = garden ? 29 : 32;
    const isLow = this._isLow(reservoir);
    const top = 208.5 - Math.min(Math.max(share ?? 0, isLow ? 0.1 : 0), 1) * 81;
    const text = state ? this._format(state) : t.unavailable;
    const name = this._device(reservoir);
    let caption = name;
    // A long state would not fit next to the name.
    if (stored !== null) caption = `${name} · ${text}`.length > room ? text : `${name} · ${text}`;
    const pump =
      outlet && this._pump(outlet, reservoir.outlet_status, reservoir.outlet_pumping, t.running);
    const float = (value, on, position) =>
      typeof value === "boolean"
        ? `<circle class="float ${on ? "on" : ""}" cx="206" cy="${position}" r="4.5"/>`
        : "";
    return `<g ${this._more(stored === null ? reservoir.reservoir_state : reservoir.stored, `${name} ${text}`)}>
        <rect class="hole" x="196" y="126" width="88" height="84" rx="4"/>
        <g clip-path="url(#r-${id})"><rect class="water ${stored === null ? "guess" : ""} ${isLow ? "low" : ""}" x="196" y="0" width="88" height="300" style="transform:translateY(${top.toFixed(1)}px)"/></g>
        <g>${float(info.reached, info.reached, 140)}</g>
        <g>${float(info.dry, !info.dry, 199)}</g>
        <text class="big ${isLow ? "low" : ""}" x="196" y="230">${stored === null ? esc(shorten(text, 19)) : `${this._number(stored, 0)} L`}</text>
        <text class="dim" x="196" y="246">${esc(shorten(caption, room))}</text>
      </g>
      <g>${
        pump
          ? `<g>${this._outlet("M262 196V92", pump.moving, garden)}</g>
        <g>${garden ? "" : this._sprinklers(pump.moving)}</g>
        <g ${this._more(pump.target, `${pump.name} ${pump.text}`)}>
          <rect class="device ${pump.moving ? "on" : ""}" x="250" y="81" width="24" height="21" rx="4"/>
          <rect x="188" y="26" width="190" height="36" fill="transparent"/>
          <text class="sky" x="190" y="42">${esc(shorten(pump.name, 24))}</text>
          <text class="sky sub" x="190" y="58">${esc(pump.text)}</text>
        </g>
        <g>${this._flow(pump, 190)}</g>`
          : garden
            ? this._outlet("M262 196V92", false, garden)
            : ""
      }</g>`;
  }

  /** Return [entity, key, label] for each setting on the card. */
  _settingRows(well, reservoir) {
    const t = this._t;
    const level = settingsLevel(this._config);
    if (level === "none") return [];
    const rows = [];
    const add = (part, key, label = t[key]) => {
      if (part && this._state(part[key])) rows.push([part[key], key, label]);
    };
    if (level === "all") {
      WELL_SETTINGS.forEach((key) =>
        add(well, key, key.startsWith("alarm") ? `${this._device(well)}: ${t[key]}` : t[key]),
      );
      add(reservoir, "outlet_control");
      const name = (key) => `${this._device(reservoir)}: ${t[key]}`;
      add(reservoir, "alarm", name("alarm"));
      add(reservoir, "alarm_volume", name("alarm_volume"));
      add(reservoir || well, "close_consumers");
    } else {
      add(well, "mode");
    }
    for (const place of [well, reservoir]) {
      const info = this._state(place?.status || place?.reservoir_state)?.attributes;
      if (level !== "all" && !info?.suspects?.length && !info?.ignored?.length) continue;
      IGNORE_SETTINGS.forEach((key) => add(place, key, `${this._device(place)}: ${t[key]}`));
    }
    return rows;
  }

  _settings(well, reservoir) {
    const t = this._t;
    const settings = this._settingRows(well, reservoir);
    const noLimit = num(this._state(well?.economy_reserve)) === 0;
    const hinted = settings.some(([, key]) => key === "economy_reserve") ? "economy_reserve" : "mode";
    const isEconomy = this._state(well?.mode)?.state === "economy";
    const rows = settings.map(([entityId, key, name]) => {
      const state = this._state(entityId);
      const common = `data-set="${esc(entityId)}" data-key="${key}" aria-label="${esc(name)}" ${
        known(state) ? "" : "disabled"
      }`;
      const domain = entityId.split(".")[0];
      let field;
      if (domain === "select") {
        field = `<select ${common}>${(state.attributes.options || [])
          .map(
            (option) =>
              `<option value="${esc(option)}" ${option === state.state ? "selected" : ""}>${esc(
                this._format(state, option),
              )}</option>`,
          )
          .join("")}</select>`;
      } else if (domain === "switch") {
        field = `<input type="checkbox" ${state.state === "on" ? "checked" : ""} ${common}>`;
      } else if (domain === "number") {
        const { min, max, unit_of_measurement: unit } = state.attributes;
        // Any step, because rounding errors would make valid numbers invalid.
        field = `<input type="number" inputmode="decimal" step="any" min="${esc(min)}" max="${esc(max)}" value="${esc(state.state)}" ${common}>${esc(unit)}`;
      } else {
        field = `<input type="time" value="${esc(state.state.slice(0, 5))}" ${common}>`;
      }
      return `<label class="row"><span>${esc(name)}${
        key === hinted && noLimit && isEconomy ? `<small>${esc(t.noLimit)}</small>` : ""
      }</span><span class="field">${field}</span></label>`;
    });
    if (!rows.length) return "";
    const mode = this._state(well?.mode);
    const today = known(this._state(well?.water_today));
    return `<details><summary>${esc(t.settings)}<span>${esc(
      mode ? this._format(mode) : "",
    )}</span></summary><div>${rows.join("")}${
      today
        ? `<div class="row" data-more="${esc(well.water_today)}"><span>${esc(t.today)}</span><span>${this._number(num(today), 0)} L</span></div>`
        : ""
    }</div><div class="${this._error ? "error" : ""}">${this._error ? esc(t.failed) : ""}</div></details>`;
  }
}

if (globalThis.customElements && !customElements.get("garden-well-card")) {
  customElements.define("garden-well-card", GardenWellCard);
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "garden-well-card",
    name: "Garden Well Card",
    description: "Wells, reservoirs and pumps of the Well Management integration",
    preview: true,
    documentationURL: "https://github.com/stanogustafik/garden-well-ha-lovelace-card",
  });
  console.info(`garden-well-card ${VERSION}`);
}

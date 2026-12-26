/**
 * Garden Well Card: shows and tunes the Well Management integration.
 * No dependencies and no build step. All control logic is in the integration.
 */

const VERSION = "0.1.0";
const DOMAIN = "well_management";

const TEXTS = {
  en: {
    title: "Garden",
    empty: "No well found. Install the Well Management integration and add a reservoir and a well.",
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
    form: {
      title: "Title",
      devices: "Wells to show (all if empty)",
      sensors: "Sensors under the title",
      show_settings: "Show settings",
    },
  },
  sk: {
    title: "Záhrada",
    empty: "Nenašla sa žiadna studňa. Nainštalujte integráciu Well Management a pridajte nádrž a studňu.",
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
    form: {
      title: "Názov",
      devices: "Zobrazené studne (všetky, ak je prázdne)",
      sensors: "Senzory pod názvom",
      show_settings: "Zobraziť nastavenia",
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

/** Find the wells of the integration, each with its reservoir. */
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
  const reservoirs = new Map();
  for (const part of parts) {
    const id = hass.states[part.reservoir_state]?.attributes.reservoir_id;
    if (id) reservoirs.set(id, part);
  }
  return parts
    .filter((part) => part.status && (!devices?.length || devices.includes(part.device)))
    .map((well) => ({
      ...well,
      reservoir: reservoirs.get(hass.states[well.status]?.attributes.reservoir_id),
    }));
}

const WELL_TOP = 98;
const WELL_BOTTOM = 246;

/** Place levels and their labels in the drawing so that labels do not overlap. */
export function layoutWell({ level, start, stop, max, depth }) {
  const highest = Math.max(level ?? 0, start ?? 0, stop ?? 0, max ?? 0);
  const scale = depth && depth >= highest ? depth : highest * 1.2 || 1;
  const y = (value) =>
    value === null || value === undefined
      ? null
      : WELL_BOTTOM - (Math.max(value, 0) / scale) * (WELL_BOTTOM - WELL_TOP);
  const result = { level: y(level), start: y(start), stop: y(stop), max: y(max) };
  result.startLabel = start === null ? null : Math.min(Math.max(result.start + 4, 146), 208);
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
    if (value !== undefined && value !== null && from.value !== value) from.value = value;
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
.pipe { fill: none; stroke: #7b858d; stroke-width: 4; }
.flow { fill: none; stroke: #5cc4ff; stroke-width: 4; stroke-dasharray: 7 5; animation: flow .7s linear infinite; }
.spray { fill: none; stroke: #5cc4ff; stroke-width: 2; stroke-dasharray: 3 4; animation: flow .5s linear infinite; }
.device { fill: #aab3ba; }
.device.on { fill: #ffc24d; }
.mark { stroke: #ffc24d; stroke-width: 1.5; stroke-dasharray: 4 2; }
.mark.max { stroke: #fff; stroke-width: 1; stroke-dasharray: none; }
.float { fill: #6b625a; }
.float.on { fill: #57c7a0; }
[data-more] { cursor: pointer; }
[data-more]:focus-visible, button:focus-visible, summary:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
@keyframes flow { to { stroke-dashoffset: -12; } }
@media (prefers-reduced-motion: reduce) { .flow, .spray { animation: none; } .water { transition: none; } }
details { padding: 0 16px; border-top: 1px solid var(--divider-color); }
summary { cursor: pointer; padding: 14px 0; }
summary span { float: right; color: var(--secondary-text-color); }
.row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; }
.row span:first-child { min-width: 0; }
.row .field { display: flex; align-items: center; gap: 6px; flex: none; color: var(--secondary-text-color); }
input, select { font: inherit; font-size: 16px; color: var(--primary-text-color); background: var(--secondary-background-color); border: 1px solid var(--divider-color); border-radius: 8px; padding: 8px; box-sizing: border-box; min-height: 40px; }
input[type=number] { width: 92px; text-align: right; }
.reset { font: inherit; width: calc(100% - 32px); margin: 12px 16px; min-height: 44px; cursor: pointer; border: 0; border-radius: 8px; color: #fff; background: #b3261e; }
.error { padding: 0 0 12px; color: var(--error-color, #db4437); }
`;

const SETTINGS = [
  "control",
  "mode",
  "start_offset",
  "start_level",
  "stop_level",
  "min_spread",
  "economy_reserve",
  "rest_start",
  "rest_end",
];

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
              entity: { integration: DOMAIN, domain: "select" },
            },
          },
        },
        { name: "sensors", selector: { entity: { multiple: true } } },
        { name: "show_settings", default: true, selector: { boolean: {} } },
      ],
      computeLabel: (schema) => labels[schema.name],
    };
  }

  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    for (const key of ["devices", "sensors"]) {
      if (config[key] !== undefined && !Array.isArray(config[key])) {
        throw new Error(`"${key}" must be a list`);
      }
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
    this._render();
  }

  // --- Events ---------------------------------------------------------------

  _onClick(event) {
    const reset = event.target.closest("[data-reset]");
    if (reset) {
      this._call("button", "press", reset.dataset.reset, {});
      return;
    }
    const entityId = event.target.closest("[data-more]")?.dataset.more;
    if (!entityId) return;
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
    const restore = () => {
      field.value = this._hass.states[entityId]?.state ?? "";
    };
    if (value === "" || !field.checkValidity()) {
      field.reportValidity();
      restore();
      return;
    }
    if (key === "control" && value === "active" && !confirm(this._t.confirmActive)) {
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
    this._seen = undefined;
    this._render();
  }

  // --- Rendering ------------------------------------------------------------

  _render() {
    const hass = this._hass;
    if (!hass || !this._config || !this._card) return;
    this._t = texts(hass.locale?.language || hass.language);
    const wells = discover(hass, this._config.devices);
    const watched = this._watched(wells).map((id) => hass.states[id]);
    const seen = [hass.entities, hass.locale, hass.formatEntityState, ...watched];
    if (
      this._seen?.length === seen.length &&
      seen.every((item, index) => item === this._seen[index])
    ) {
      return;
    }
    this._seen = seen;
    const next = document.createElement("template");
    next.innerHTML = `${this._header()}${
      wells.length
        ? wells.map((well) => this._well(well)).join("")
        : `<div class="empty">${esc(this._t.empty)}</div>`
    }`;
    morphChildren(this._card, next.content);
  }

  _watched(wells) {
    const ids = [...(this._config.sensors || [])];
    for (const well of wells) {
      const { reservoir = {}, device, ...entities } = well;
      const { device: _, ...others } = reservoir;
      ids.push(...Object.values(entities), ...Object.values(others));
      ids.push(this._hass.states[well.status]?.attributes.pump);
      const outlet = this._hass.states[reservoir.reservoir_state]?.attributes || {};
      ids.push(outlet.outlet_pump, outlet.outlet_power);
    }
    return ids.filter(Boolean);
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

  _well(well) {
    const status = this._state(well.status);
    const info = status?.attributes || {};
    const locked = info.fault && this._state(well.reset_fault);
    return `<section>${this._summary(well, status, info)}
      <div>${locked ? `<button class="reset" data-reset="${esc(well.reset_fault)}">${esc(this._t.reset_fault)}</button>` : ""}</div>
      ${this._scene(well, info)}
      <div>${this._config.show_settings === false ? "" : this._settings(well)}</div></section>`;
  }

  _summary(well, status, info) {
    const t = this._t;
    const name = this._hass.devices?.[well.device]?.name_by_user ||
      this._hass.devices?.[well.device]?.name || "";
    if (!known(status)) {
      return `<div class="status"><b>${esc(name)}</b><small>${esc(t.loading)}</small></div>`;
    }
    const details = [];
    const start = num(this._state(well.effective_start));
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
    const control = this._state(well.control);
    if (control?.state === "monitor") {
      let note = this._format(control);
      const pump = this._state(info.pump)?.state;
      if (info.pump_should_be_on === true && pump === "off") note += `: ${t.wouldOn}`;
      if (info.pump_should_be_on === false && pump === "on") note += `: ${t.wouldOff}`;
      details.push(note);
    }
    const problem = this._state(well.problem)?.state === "on" ? " problem" : "";
    return `<div class="status${problem}"><b>${esc(name)}: ${esc(
      this._format(status),
    )}</b><small>${details.map(esc).join("<br>")}</small></div>`;
  }

  _pumpText(isOn, moving, movingText, flow, power) {
    const t = this._t;
    const parts = [];
    if (isOn === undefined) parts.push(t.unavailable);
    else if (moving) parts.push(movingText);
    else parts.push(isOn ? t.ready : t.off);
    if (moving && flow != null) parts.push(`${this._number(flow, 1)} L/min`);
    if (power !== null && power !== undefined) parts.push(`${this._number(power, 0)} W`);
    return parts.join(" · ");
  }

  _isOn(entityId) {
    const state = known(this._state(entityId));
    return state ? state.state === "on" : undefined;
  }

  _scene(well, info) {
    const t = this._t;
    const id = esc(well.device);
    const level = num(info.water_level);
    const at = {
      level,
      start: num(this._state(well.effective_start)),
      stop: num(this._state(well.stop_level)),
      max: num(this._state(well.max_level)),
    };
    const y = layoutWell({ ...at, depth: num(info.well_depth) });
    const pumping = this._state(well.pumping)?.state === "on";
    const pumpOn = this._isOn(info.pump);
    const more = (entityId, label) =>
      entityId ? `data-more="${esc(entityId)}" role="button" tabindex="0" aria-label="${esc(label)}"` : "";
    const line = (value, name) =>
      value === null ? "" : `<path class="mark ${name}" d="M32 ${value.toFixed(1)}h44"/>`;
    const label = (value, words, position) =>
      value === null
        ? ""
        : `<text class="dim" x="82" y="${position.toFixed(1)}">${esc(words)} ${this._number(value, 2)}</text>`;
    const pumpText = this._pumpText(pumpOn, pumping, t.pumping, info.flow_rate, info.power_draw);
    const levelText = level === null ? "–" : `${this._number(level, 2)} m`;
    const ground = 106;
    const fill = y.level ?? WELL_BOTTOM;
    return `<svg class="scene" viewBox="0 22 390 246">
      <defs>
        <clipPath id="w-${id}"><rect x="33.5" y="${WELL_TOP}" width="37" height="${WELL_BOTTOM - WELL_TOP}"/></clipPath>
        <clipPath id="r-${id}"><rect x="197.5" y="127.5" width="85" height="81"/></clipPath>
      </defs>
      <g ${more(info.level || well.status, `${t.level} ${levelText}`)}>
        <rect class="hole" x="32" y="${WELL_TOP - 4}" width="40" height="${WELL_BOTTOM - WELL_TOP + 6}"/>
        <g clip-path="url(#w-${id})"><rect class="water" x="33" y="0" width="38" height="300" style="transform:translateY(${fill.toFixed(1)}px)"/></g>
        <g>${line(y.max, "max")}</g><g>${line(y.start, "")}</g><g>${line(y.stop, "")}</g>
        <text class="big" x="82" y="130">${levelText}</text>
        <g>${label(at.start, t.start, y.startLabel)}</g>
        <g>${label(at.stop, t.stop, y.stopLabel)}</g>
        <g>${label(at.max, t.max, 243)}</g>
      </g>
      <path class="${pumping ? "flow" : "pipe"}" d="M52 222V88H214V${well.reservoir ? 136 : ground}"/>
      <g ${more(info.pump, `${this._name(info.pump)} ${pumpText}`)}>
        <rect class="device ${pumping ? "on" : ""}" x="45" y="214" width="14" height="25" rx="4"/>
        <rect x="8" y="36" width="172" height="48" fill="transparent"/>
        <text class="sky" x="16" y="56">${esc(shorten(this._name(info.pump) || t.pump, 22))}</text>
        <text class="sky sub" x="16" y="73">${esc(pumpText)}</text>
      </g>
      <g>${well.reservoir ? this._reservoir(well.reservoir, id, more) : ""}</g>
    </svg>`;
  }

  _reservoir(reservoir, id, more) {
    const t = this._t;
    const state = this._state(reservoir.reservoir_state);
    const info = state?.attributes || {};
    const stored = num(known(this._state(reservoir.stored)));
    const kind = state?.state;
    const guess = { full: 0.85, partial: 0.45, empty: 0.04 }[kind];
    const share = stored === null ? guess : stored / (info.volume || 1);
    const top = 208.5 - Math.min(Math.max(share ?? 0, 0), 1) * 81;
    const text = state ? this._format(state) : t.unavailable;
    const name = this._hass.devices?.[reservoir.device]?.name_by_user ||
      this._hass.devices?.[reservoir.device]?.name || "";
    const outflow = num(known(this._state(reservoir.outflow)));
    const running = outflow !== null && outflow > 0;
    const hasOutlet = Boolean(info.outlet_pump || reservoir.outflow);
    const power = info.outlet_power ? num(known(this._state(info.outlet_power))) : null;
    const pumpText = this._pumpText(this._isOn(info.outlet_pump), running, t.running, null, power);
    const known3 = ["full", "partial", "empty"].includes(kind);
    const spray = (x) =>
      `<path stroke="#aab3ba" stroke-width="4" d="M${x} 104v-9"/>${
        running
          ? `<path class="spray" d="M${x} 93q-12 -20 -26 -3M${x} 93q-7 -27 -15 -22M${x} 93q7 -27 15 -22M${x} 93q12 -20 26 -3"/>`
          : ""
      }`;
    return `<g ${more(stored === null ? reservoir.reservoir_state : reservoir.stored, `${name} ${text}`)}>
        <rect class="hole" x="196" y="126" width="88" height="84" rx="4"/>
        <g clip-path="url(#r-${id})"><rect class="water ${stored === null ? "guess" : ""}" x="196" y="0" width="88" height="300" style="transform:translateY(${top.toFixed(1)}px)"/></g>
        <circle class="float ${known3 && kind === "full" ? "on" : ""}" cx="206" cy="140" r="4.5"/>
        <circle class="float ${known3 && kind !== "empty" ? "on" : ""}" cx="206" cy="199" r="4.5"/>
        <text class="big" x="196" y="230">${stored === null ? esc(text) : `${this._number(stored, 0)} L`}</text>
        <text class="dim" x="196" y="246">${esc(shorten(stored === null ? name : `${name} · ${text}`, 34))}</text>
      </g>
      <g>${
        hasOutlet
          ? `<path class="${running ? "flow" : "pipe"}" d="M262 196V92H366"/>
        ${spray(322)}${spray(364)}
        <g ${more(info.outlet_pump, `${this._name(info.outlet_pump)} ${pumpText}`)}>
          <rect class="device ${running ? "on" : ""}" x="250" y="81" width="24" height="21" rx="4"/>
          ${
            info.outlet_pump
              ? `<rect x="188" y="36" width="104" height="42" fill="transparent"/>
          <text class="sky" x="190" y="56">${esc(shorten(this._name(info.outlet_pump), 14))}</text>
          <text class="sky sub" x="190" y="73">${esc(pumpText)}</text>`
              : ""
          }
        </g>
        <g ${more(info.outlet_flow, `${outflow ?? "–"} L/min`)}>${
          reservoir.outflow
            ? `<text class="sky big" x="376" y="40" text-anchor="end">${
                outflow === null ? "–" : this._number(outflow, 1)
              } L/min</text>`
            : ""
        }</g>`
          : ""
      }</g>`;
  }

  _settings(well) {
    const t = this._t;
    const rows = SETTINGS.filter((key) => this._state(well[key])).map((key) => {
      const entityId = well[key];
      const state = this._state(entityId);
      const common = `data-set="${esc(entityId)}" data-key="${key}" aria-label="${esc(t[key])}" ${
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
      } else if (domain === "number") {
        const { min, max, step, unit_of_measurement: unit } = state.attributes;
        // Any step, because rounding errors would make valid numbers invalid.
        field = `<input type="number" inputmode="decimal" step="any" min="${esc(min)}" max="${esc(max)}" data-step="${esc(step)}" value="${esc(state.state)}" ${common}>${esc(unit)}`;
      } else {
        field = `<input type="time" value="${esc(state.state.slice(0, 5))}" ${common}>`;
      }
      return `<label class="row"><span>${esc(t[key])}</span><span class="field">${field}</span></label>`;
    });
    const mode = this._state(well.mode);
    const today = known(this._state(well.water_today));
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

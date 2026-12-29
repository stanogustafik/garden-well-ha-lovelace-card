/**
 * Zapny Well Card and Zapny Irrigation Card: show and tune the Zapny Well integration.
 * No dependencies and no build step. All control logic is in the integration.
 */

const VERSION = "0.7.0";
// The second one was used until version 0.6 of the integration.
const DOMAINS = ["zapny_well", "well_management"];
const DEVICES = DOMAINS.map((integration) => ({ integration }));
const GUIDE = "https://github.com/zapny-ha/zapny-well#readme";

const TEXTS = {
  en: {
    title: "Garden",
    empty: "No water system found. Install the Zapny Well integration and add your water source.",
    docs: "How to set it up",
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
    irrigation: {
      title: "Irrigation",
      none: "Irrigation is not set up. In the Zapny Well integration choose Reconfigure, add sprinklers and valves, and turn on Irrigation.",
      noPlan: "Nothing is planned yet",
      isOff: "Watering by the plan is turned off",
      turnOn: "Turn on",
      today: "Today",
      tomorrow: "tomorrow",
      todayAt: "today",
      next: (day, time, name) => `Next ${day} at ${time}: ${name}`,
      needs: (minutes, litres) => `${minutes} min${litres ? `, about ${litres} L` : ""}`,
      stored: (litres) => `${litres} L stored`,
      first: (names) => `Begins with ${names}, because the water ran out last time`,
      wouldNot: (reason) => `It would not start now: ${reason}`,
      notStarted: (time, name, reason) => `${name} did not start at ${time}: ${reason}`,
      stopped: (time, name, reason) => `${name} was stopped at ${time}: ${reason}`,
      watering: (names) => `Watering: ${names}`,
      left: (minutes) => `${minutes} min left`,
      then: (names) => `then ${names}`,
      ends: (time) => `ends at ${time}`,
      stop: "Stop",
      nextZone: "Next zone",
      start: "Start now",
      skipNext: "Skip the next one",
      week: (litres) => `About ${litres} L a week.`,
      hint: "Tap a field to change it.",
      mark: "! means that zones together need too much water.",
      add: "Add a program",
      newName: "New program",
      name: "Name",
      startsAt: "Start",
      order: "Order",
      minutes: "Minutes",
      orderHint: "The first number is the order. Zones with the same number run together. The second one is minutes.",
      total: (minutes, end) => `${minutes} min in total, until ${end}`,
      about: (litres) => `about ${litres} L`,
      mayNotLast: (need, stored) =>
        `The water may not last: about ${need} L are needed, ${stored} L are stored.`,
      over: (names, flow, limit) =>
        `${names} together need ${flow} L/min, but the pump delivers about ${limit}. The pressure drops and the sprinklers may not reach far enough.`,
      together: (names) =>
        `${names} run together. Enter their flow and the flow of the pump in the settings, and the card tells whether the pressure is enough.`,
      overlapOver: (name, flow, limit) =>
        `Overlaps with ${name}: together up to ${flow} L/min, but the pump delivers about ${limit}. Move the start.`,
      overlap: (name) => `Overlaps with ${name}, so more zones run at once.`,
      skipDay: (day) => `Skip only ${day}`,
      unskipDay: (day) => `Do not skip ${day}`,
      delete: "Delete",
      confirmDelete: (name) => `Delete the program ${name}?`,
      cancel: "Close",
      discard: "Discard the changes that are not saved?",
      save: "Save",
      needDays: "Choose at least one day.",
      needZones: "Give at least one zone some minutes.",
      conditions: "When not to water",
      count: (on, all) => `${on} of ${all}`,
      skip_rain: "Do not start while it rains",
      stop_rain: "Stop when it starts to rain",
      skip_wet: "Do not start while the soil is wet",
      skip_forecast: "Do not start before heavy rain",
      check_water: "Do not water when the source is empty",
      rest: "The rest of the program is left out.",
      waterHint: "Little water only gives a warning. A running program stops when the water runs out.",
      within: "within",
      hours: "hours, at least",
      expected: (rain, hours) => `Forecast: ${rain} mm within ${hours} hours`,
      noForecast: "The amount of rain is not available, so this prevents nothing.",
      moreSensors: "Choose a rain sensor, a soil sensor and a forecast in the integration to get more conditions.",
      settings: "Settings",
      enabled: "Water by the plan",
      capacity: "Flow the pump can deliver",
      flows: "Flow of the zones in L/min. The card learns it when a zone runs alone. A number you enter takes precedence.",
      learned: "learned",
      failed: "That did not work.",
      form: { title: "Title", device: "Irrigation" },
      reasons: {
        rain: "it rains",
        wet: "the soil is wet",
        forecast: "heavy rain is forecast",
        water: "there is no water",
        missed: "Home Assistant was not running",
        interrupted: "Home Assistant or the integration was restarted",
      },
      results: {
        done: "done",
        rain: "rain",
        wet: "wet",
        forecast: "rain",
        water: "water",
        skipped: "skipped",
        missed: "missed",
        interrupted: "stopped",
        manual: "stopped",
        running: "running",
      },
    },
  },
  sk: {
    title: "Záhrada",
    empty: "Nenašiel sa žiadny vodný systém. Nainštalujte integráciu Zapny Well a pridajte svoj zdroj vody.",
    docs: "Ako na to",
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
    irrigation: {
      title: "Polievanie",
      none: "Závlaha nie je nastavená. V integrácii Zapny Well zvoľte zmenu konfigurácie, pridajte zavlažovače a ventily a zapnite Závlahu.",
      noPlan: "Zatiaľ nie je nič naplánované",
      isOff: "Polievanie podľa plánu je vypnuté",
      turnOn: "Zapnúť",
      today: "Dnes",
      tomorrow: "zajtra",
      todayAt: "dnes",
      next: (day, time, name) => `Najbližšie ${day} o ${time}: ${name}`,
      needs: (minutes, litres) => `${minutes} min${litres ? `, asi ${litres} L` : ""}`,
      stored: (litres) => `v nádrži je ${litres} L`,
      first: (names) => `Začne sa zónou ${names}, lebo minule nevystačila voda`,
      wouldNot: (reason) => `Teraz by sa nespustilo: ${reason}`,
      notStarted: (time, name, reason) => `Program ${name} sa o ${time} nespustil: ${reason}`,
      stopped: (time, name, reason) => `Program ${name} sa o ${time} zastavil: ${reason}`,
      watering: (names) => `Polieva sa: ${names}`,
      left: (minutes) => `ešte ${minutes} min`,
      then: (names) => `potom ${names}`,
      ends: (time) => `koniec o ${time}`,
      stop: "Zastaviť",
      nextZone: "Ďalšia zóna",
      start: "Spustiť teraz",
      skipNext: "Vynechať najbližšie",
      week: (litres) => `Za týždeň asi ${litres} L.`,
      hint: "Ťuknutím na políčko program upravíte.",
      mark: "! znamená, že zóny spolu berú priveľa vody.",
      add: "Pridať program",
      newName: "Nový program",
      name: "Názov",
      startsAt: "Začiatok",
      order: "Poradie",
      minutes: "Minúty",
      orderHint: "Prvé číslo je poradie. Zóny s rovnakým číslom idú naraz. Druhé číslo sú minúty.",
      total: (minutes, end) => `Spolu ${minutes} min, do ${end}`,
      about: (litres) => `asi ${litres} L`,
      mayNotLast: (need, stored) =>
        `Zásoba nemusí stačiť: treba asi ${need} L, v nádrži je ${stored} L.`,
      over: (names, flow, limit) =>
        `${names} potrebujú spolu ${flow} L/min, čerpadlo dá asi ${limit}. Tlak klesne a závlaha nemusí dočiahnuť.`,
      together: (names) =>
        `${names} pôjdu naraz. V nastaveniach zadajte ich prietok a prietok čerpadla, aby karta vedela povedať, či bude stačiť tlak.`,
      overlapOver: (name, flow, limit) =>
        `Prekrýva sa s programom ${name}: spolu až ${flow} L/min, čerpadlo dá asi ${limit}. Posuňte začiatok.`,
      overlap: (name) => `Prekrýva sa s programom ${name}, takže pôjde viac zón naraz.`,
      skipDay: (day) => `Vynechať len ${day}`,
      unskipDay: (day) => `Nevynechať ${day}`,
      delete: "Odstrániť",
      confirmDelete: (name) => `Odstrániť program ${name}?`,
      cancel: "Zavrieť",
      discard: "Zahodiť neuložené zmeny?",
      accusative: ["pondelok", "utorok", "stredu", "štvrtok", "piatok", "sobotu", "nedeľu"],
      save: "Uložiť",
      needDays: "Vyberte aspoň jeden deň.",
      needZones: "Zadajte minúty aspoň jednej zóne.",
      conditions: "Kedy nepolievať",
      count: (on, all) => `${on} z ${all}`,
      skip_rain: "Nespustiť, keď prší",
      stop_rain: "Zastaviť, keď začne pršať",
      skip_wet: "Nespustiť, keď je pôda vlhká",
      skip_forecast: "Nespustiť pred silným dažďom",
      check_water: "Nepolievať, keď je nádrž alebo studňa prázdna",
      rest: "Zvyšok programu sa vynechá.",
      waterHint: "Pri malej zásobe karta len upozorní. Keď sa voda minie, bežiace polievanie sa zastaví.",
      within: "do",
      hours: "hodín, aspoň",
      expected: (rain, hours) => `Predpoveď: ${rain} mm do ${hours} hodín`,
      noForecast: "Množstvo zrážok nie je dostupné, preto to ničomu nebráni.",
      moreSensors: "Ďalšie podmienky pribudnú, keď v integrácii vyberiete snímač dažďa, vlhkosti pôdy a predpoveď.",
      settings: "Nastavenia",
      enabled: "Polievať podľa plánu",
      capacity: "Prietok, ktorý čerpadlo zvládne",
      flows: "Prietok zón v L/min. Naučí sa sám, keď zóna beží samostatne. Zadané číslo má prednosť.",
      learned: "naučené",
      failed: "Nepodarilo sa to.",
      form: { title: "Nadpis", device: "Závlaha" },
      reasons: {
        rain: "prší",
        wet: "pôda je vlhká",
        forecast: "čaká sa silný dážď",
        water: "nie je voda",
        missed: "Home Assistant nebežal",
        interrupted: "Home Assistant alebo integrácia sa reštartovali",
      },
      results: {
        done: "hotovo",
        rain: "prší",
        wet: "vlhko",
        forecast: "dážď",
        water: "voda",
        skipped: "vynech.",
        missed: "zmešk.",
        interrupted: "preruš.",
        manual: "zastav.",
        running: "polieva",
      },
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
    if (!DOMAINS.includes(entity.platform) || !entity.device_id) continue;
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

const icon = (name) => `<ha-icon icon="mdi:${name}" aria-hidden="true"></ha-icon>`;
const DOT = '<i class="dot"></i>';
const guide = (t) =>
  `<a href="${GUIDE}" target="_blank" rel="noreferrer">${esc(t.docs)}</a>`;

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
:host {
  display: block;
  --zapny-accent: var(--zapny-theme-accent, #ffb400);
  --zapny-on-accent: #0f1b2d;
  --zapny-ok: #14b8a6;
  --zapny-radius: 8px;
  --zapny-warning: var(--warning-color, #ffa600);
  --zapny-error: var(--error-color, #db4437);
  /* White text needs a darker red than the error color of most themes. */
  --zapny-danger: #b3261e;
  /* The drawing has colors of its own, because they stand for water, soil and metal. */
  --zapny-scene-grass: #3f7d3a;
  --zapny-scene-soil: #3a2b20;
  --zapny-scene-deep: #2e2219;
  --zapny-scene-text: #f2ece6;
  --zapny-scene-dim: #d3c7bc;
  --zapny-scene-hole: #14100d;
  --zapny-scene-rim: #8d847b;
  --zapny-scene-water: #2676ad;
  --zapny-scene-low: #c62f2f;
  --zapny-scene-low-text: #ff8a80;
  --zapny-scene-flow: #5cc4ff;
  --zapny-scene-spray: #8fd6ff;
  --zapny-scene-pipe: #7b858d;
  --zapny-scene-metal: #aab3ba;
  --zapny-scene-brass: #c9b37a;
  --zapny-scene-dry: #ffa53d;
  --zapny-scene-dry-text: #ffb965;
  --zapny-scene-float: #6b625a;
  --zapny-scene-house: #6e6259;
  --zapny-scene-roof: #99503f;
}
ha-card { overflow: hidden; color: var(--primary-text-color); font-variant-numeric: tabular-nums; }
ha-icon { --mdc-icon-size: 18px; display: inline-flex; flex: none; width: 18px; height: 18px; vertical-align: -4px; margin-right: 6px; }
.dot { display: inline-block; width: 10px; height: 10px; margin-right: 7px; border-radius: 50%; background: var(--zapny-ok); }
header { padding: 16px 16px 4px; }
h2 { margin: 0; font-size: var(--ha-card-header-font-size, 22px); font-weight: 400; line-height: 1.3; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.chips:empty { display: none; }
.chips button { all: unset; position: relative; box-sizing: border-box; cursor: pointer; padding: 0 12px; font-size: 13px; line-height: 34px; color: var(--secondary-text-color); background: var(--secondary-background-color); border: 1px solid var(--divider-color); border-radius: 18px; }
/* Makes the chips easier to hit than they look. */
.chips button::after { content: ""; position: absolute; inset: -4px 0; }
.chips b { font-weight: 500; color: var(--primary-text-color); }
.status { padding: 10px 16px 0; line-height: 1.4; }
.status b { font-weight: 500; }
.status small { display: block; font-size: 13px; color: var(--secondary-text-color); }
.status.problem b { color: var(--zapny-error); }
.empty { padding: 16px; line-height: 1.5; color: var(--secondary-text-color); }
.empty a { display: block; padding: 12px 0; color: var(--primary-text-color); }
svg { display: block; width: 100%; max-width: 560px; margin: 0 auto; }
.scene { background: linear-gradient(transparent 33.3%, var(--zapny-scene-grass) 33.3% 35.4%, var(--zapny-scene-soil) 35.4% 65%, var(--zapny-scene-deep) 65%); }
svg text { font-size: 11px; fill: var(--zapny-scene-text); font-family: inherit; }
svg text.sky { fill: var(--primary-text-color); font-size: 13px; }
svg text.sky.sub { fill: var(--secondary-text-color); font-size: 11px; }
svg text.big { font-size: 18px; }
svg text.dim { fill: var(--zapny-scene-dim); }
.hole { fill: var(--zapny-scene-hole); stroke: var(--zapny-scene-rim); stroke-width: 3; }
.water { fill: var(--zapny-scene-water); transition: transform 1s ease; }
.guess { opacity: .55; }
.water.low { fill: var(--zapny-scene-low); }
svg text.low { fill: var(--zapny-scene-low-text); }
.tap { fill: none; stroke: var(--zapny-scene-brass); stroke-width: 6; stroke-linejoin: round; }
.tap.thin { stroke-width: 3; stroke-linecap: round; }
.stream { fill: none; stroke: var(--zapny-scene-flow); stroke-width: 4; stroke-dasharray: 5 2; animation: stream .35s linear infinite; }
.splash { fill: none; stroke: var(--zapny-scene-spray); stroke-width: 2; stroke-linecap: round; animation: splash .7s ease-out infinite; }
@keyframes stream { to { stroke-dashoffset: -7; } }
@keyframes splash { from { opacity: 1; transform: scale(.5); } to { opacity: 0; transform: scale(1.15); } }
.pipe { fill: none; stroke: var(--zapny-scene-pipe); stroke-width: 4; }
.flow { fill: none; stroke: var(--zapny-scene-flow); stroke-width: 4; stroke-dasharray: 7 5; animation: flow .7s linear infinite; }
.spray { fill: none; stroke: var(--zapny-scene-flow); stroke-width: 2; stroke-dasharray: 3 4; animation: flow .5s linear infinite; }
.device { fill: var(--zapny-scene-metal); }
.device.on { fill: var(--zapny-accent); }
.mark { stroke: var(--zapny-accent); stroke-width: 1.5; stroke-dasharray: 4 2; }
.mark.max { stroke: #fff; stroke-width: 1; stroke-dasharray: none; }
.garden { box-sizing: border-box; max-width: 560px; margin: 0 auto; padding-bottom: 12px; background: var(--zapny-scene-deep); color: var(--zapny-scene-text); }
.consumers { display: grid; align-items: start; }
.consumer { all: unset; box-sizing: border-box; cursor: pointer; padding: 0 3px 6px; min-width: 0; text-align: center; font-size: 12px; line-height: 1.25; -webkit-touch-callout: none; user-select: none; touch-action: manipulation; }
.consumer svg { width: 48px; margin-bottom: 4px; }
.consumer span { display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow-wrap: anywhere; }
.consumer small { display: block; font-size: 11px; color: var(--zapny-scene-dim); }
.consumer circle { fill: var(--zapny-scene-hole); stroke: var(--zapny-scene-rim); stroke-width: 2.5; }
.post { stroke: var(--zapny-scene-metal); }
.consumer .head { fill: var(--zapny-scene-metal); }
.consumer.spraying circle, .consumer.waiting circle { stroke: var(--zapny-scene-flow); }
.consumer.spraying small, .consumer.waiting small { color: var(--zapny-scene-spray); }
.consumer.dry circle { stroke: var(--zapny-scene-dry); }
.consumer.dry small { color: var(--zapny-scene-dry-text); }
.consumer.unavailable, .consumer.busy { opacity: .5; }
.expand { all: unset; box-sizing: border-box; cursor: pointer; display: block; width: 100%; min-height: 44px; padding: 12px 16px 0; text-align: center; font-size: 13px; color: var(--zapny-scene-dim); }
.row small { display: block; font-size: 12px; color: var(--secondary-text-color); }
.float { fill: var(--zapny-scene-float); }
.float.on { fill: var(--zapny-ok); }
[data-more] { cursor: pointer; }
[data-more]:focus-visible, button:focus-visible, summary:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid var(--zapny-accent); outline-offset: 2px; }
/* Amber alone is hard to see on a light theme. */
button:focus-visible, summary:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible { box-shadow: 0 0 0 2px var(--primary-text-color); }
@keyframes flow { to { stroke-dashoffset: -12; } }
@media (prefers-reduced-motion: reduce) { .flow, .spray, .stream, .splash { animation: none; } .water { transition: none; } }
details { padding: 0 16px; border-top: 1px solid var(--divider-color); }
summary { cursor: pointer; padding: 14px 0; }
summary span { float: right; color: var(--secondary-text-color); }
.row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; }
.row span:first-child { min-width: 0; }
.row .field { display: flex; align-items: center; gap: 6px; flex: none; color: var(--secondary-text-color); }
input, select { font: inherit; font-size: 16px; color: var(--primary-text-color); background: var(--secondary-background-color); border: 1px solid var(--divider-color); border-radius: var(--zapny-radius); padding: 8px; box-sizing: border-box; min-height: 44px; }
input[type=number] { width: 92px; text-align: right; }
.reset { font: inherit; width: calc(100% - 32px); margin: 12px 16px; min-height: 44px; cursor: pointer; border: 0; border-radius: var(--zapny-radius); color: #fff; background: var(--zapny-danger); }
.notices { padding: 8px 16px 0; font-size: 14px; line-height: 1.5; }
.notices:empty { display: none; }
.notices .bad { color: var(--zapny-error); }
input[type=checkbox] { width: 22px; height: 22px; min-height: 0; accent-color: var(--zapny-accent); }
.ring { stroke: var(--zapny-scene-rim); stroke-width: 1; opacity: .5; }
.house { fill: var(--zapny-scene-house); }
.roof { fill: var(--zapny-scene-roof); }
.now { padding: 8px 16px 12px; line-height: 1.4; }
.now b { display: block; font-weight: 500; }
.now .caution { color: var(--primary-text-color); }
.now small { display: block; font-size: 13px; color: var(--secondary-text-color); }
.now .bad { color: var(--zapny-error); }
.caution ha-icon { color: var(--zapny-warning); }
.actions { display: flex; gap: 8px; margin-top: 10px; }
.button { font: inherit; flex: 1; min-width: 0; min-height: 44px; padding: 8px 10px; cursor: pointer; color: var(--primary-text-color); background: var(--secondary-background-color); border: 1px solid var(--divider-color); border-radius: var(--zapny-radius); }
.button:disabled { opacity: .4; cursor: default; }
.button.main, .button[aria-pressed=true] { font-weight: 500; color: var(--zapny-on-accent); background: var(--zapny-accent); border-color: var(--zapny-accent); }
.button.danger { color: #fff; background: var(--zapny-danger); border-color: var(--zapny-danger); }
.button.warn { color: var(--zapny-error); }
.progress { display: flex; gap: 2px; height: 8px; margin-top: 8px; overflow: hidden; border-radius: 4px; }
.zones, .zones span { display: flex; gap: 1px; min-width: 0; }
.zones span { flex-direction: column; }
.zones i { flex: 1; }
.zones .ahead { opacity: .35; }
.week { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 3px; padding: 10px 8px 0; border-top: 1px solid var(--divider-color); }
.day { padding: 4px 2px; border-radius: 8px; }
.day.today { background: color-mix(in srgb, var(--zapny-accent) 18%, transparent); }
.day h3 { margin: 0 0 6px; text-align: center; font-size: 13px; font-weight: 500; color: var(--secondary-text-color); }
.day.today h3 { color: var(--primary-text-color); }
.slot { position: relative; box-sizing: border-box; display: block; width: 100%; height: 66px; margin: 0 0 4px; padding: 5px 1px 8px; overflow: hidden; cursor: pointer; font: inherit; font-size: 13px; line-height: 1.3; text-align: center; color: var(--primary-text-color); background: var(--secondary-background-color); border: 1px solid var(--divider-color); border-radius: var(--zapny-radius); }
.slot b { display: block; font-weight: 500; }
.slot small { display: block; font-size: 11px; color: var(--secondary-text-color); white-space: nowrap; }
.slot .zones { position: absolute; left: 0; right: 0; bottom: 0; height: 7px; }
.slot em { position: absolute; top: 2px; right: 2px; width: 14px; border-radius: 7px; font-size: 11px; font-style: normal; font-weight: 700; line-height: 14px; color: var(--zapny-on-accent); background: var(--zapny-accent); }
.slot.past { opacity: .6; }
.slot.empty-slot { padding: 0; font-size: 18px; color: var(--secondary-text-color); background: none; border-style: dashed; }
.slot.not { border-style: dashed; }
.slot.not b { text-decoration: line-through; }
.slot.not small { color: var(--zapny-error); }
.slot.not .zones { opacity: .3; }
.slot.running { border-color: var(--zapny-ok); box-shadow: 0 0 0 1px var(--zapny-ok); }
.slot.chosen { border-color: var(--zapny-accent); box-shadow: 0 0 0 1px var(--zapny-accent); }
.legend { display: flex; flex-wrap: wrap; gap: 2px 12px; padding: 4px 16px 2px; font-size: 12px; line-height: 1.5; color: var(--secondary-text-color); }
.legend span { display: flex; align-items: center; gap: 5px; }
.legend i { flex: none; width: 10px; height: 10px; border-radius: 3px; }
.legend .open { font-weight: 500; color: var(--primary-text-color); }
.now .warning { margin: 0 0 8px; }
.week-box { container-type: inline-size; }
@container (max-width: 350px) { .week { gap: 2px; padding-inline: 4px; } .day { padding: 4px 0; } .day h3, .slot { font-size: 12px; } .slot { padding-inline: 0; } .slot small { font-size: 10px; } }
.note { margin: 0; padding: 6px 16px 12px; font-size: 13px; line-height: 1.4; color: var(--secondary-text-color); }
.wide { display: block; width: calc(100% - 32px); margin: 0 16px 14px; }
.editor { padding: 14px 16px; border-top: 1px solid var(--divider-color); }
.editor .note { padding: 8px 0; }
.editor .wide { width: 100%; margin: 0 0 8px; }
.fields { display: flex; gap: 8px; }
.fields input[type=text] { flex: 1; min-width: 0; }
.days { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 5px; margin-top: 12px; }
.days .button { padding: 0; }
.zone { display: flex; align-items: center; gap: 6px; min-height: 52px; }
.zone > span { flex: 1; min-width: 0; padding-left: 20px; position: relative; overflow-wrap: anywhere; line-height: 1.25; }
.zone > span i { position: absolute; left: 0; top: 3px; width: 12px; height: 12px; border-radius: 3px; }
.zone.unused > span { opacity: .55; }
.zone small { display: block; font-size: 12px; color: var(--secondary-text-color); }
.zone select { width: 52px; padding: 8px 4px; }
.zone input[type=number] { width: 52px; padding: 8px 2px; text-align: center; appearance: textfield; }
.zone .button { touch-action: manipulation; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; flex: none; width: 44px; padding: 0; font-size: 20px; }
.warning { display: flex; margin: 0 0 10px; padding: 10px 12px; border-left: 3px solid var(--zapny-warning); border-radius: var(--zapny-radius); font-size: 14px; line-height: 1.4; background: color-mix(in srgb, var(--zapny-warning) 16%, transparent); }
.warning ha-icon { margin-top: 1px; color: var(--zapny-warning); }
.condition { position: relative; display: flex; gap: 12px; padding: 10px 0; }
.condition > input { position: relative; z-index: 1; flex: none; margin: 0; }
.condition label { display: block; }
.condition label::before { content: ""; position: absolute; top: 0; left: 0; width: 100%; height: 48px; }
.condition small { display: block; font-size: 13px; color: var(--secondary-text-color); }
.condition .limits { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px; font-size: 14px; }
.condition .limits input { width: 68px; }
.error { padding: 0 0 12px; color: var(--zapny-error); }
`;

/** What both cards share: drawing only when something changed, and calling actions. */
class BaseCard extends (globalThis.HTMLElement ?? class {}) {
  set hass(hass) {
    this._hass = hass;
    this._render();
  }

  /** Add more listeners to the card. */
  _listen() {}

  connectedCallback() {
    if (this.shadowRoot) {
      this._refresh();
      return;
    }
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
    this._listen();
    this._render();
  }

  disconnectedCallback() {
    clearTimeout(this._recheck);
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

  async _call(domain, service, entityId, data, onError) {
    this._error = false;
    try {
      await this._hass.callService(domain, service, entityId ? { entity_id: entityId, ...data } : data);
    } catch (err) {
      // Home Assistant shows the reason itself.
      this._error = true;
      onError?.();
    }
    this._refresh();
    return !this._error;
  }

  /** Return the entities that the card depends on. */
  _watched() {
    throw new Error("not implemented");
  }

  /** Return the content of the card. */
  _content() {
    throw new Error("not implemented");
  }

  _render() {
    const hass = this._hass;
    if (!hass || !this._config || !this._card) return;
    this._t = texts(hass.locale?.language || hass.language);
    const watched = this._watched().map((id) => hass.states[id]);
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
    next.innerHTML = this._content();
    morphChildren(this._card, next.content);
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
}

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

class ZapnyWellCard extends BaseCard {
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
              filter: DEVICES,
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

  getCardSize() {
    return 7;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  _listen() {
    this._card.addEventListener("pointerdown", (event) => this._onPress(event));
    for (const name of ["pointerup", "pointerleave", "pointercancel"]) {
      this._card.addEventListener(name, () => clearTimeout(this._hold));
    }
    this._card.addEventListener("contextmenu", (event) => {
      if (event.target.closest("[data-consumer]")) event.preventDefault();
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._hold);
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

  // --- Rendering ------------------------------------------------------------

  _content() {
    const views = discover(this._hass, this._config.devices);
    return `${this._header()}${
      views.length
        ? views.map((view, index) => this._view(view, index === views.length - 1)).join("")
        : `<div class="empty">${esc(this._t.empty)}${guide(this._t)}</div>`
    }`;
  }

  _watched() {
    const views = discover(this._hass, this._config.devices);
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
    if (this._isLow(place)) lines.push(["bad", t.lowWater, "water-alert"]);
    if (info.level && info.decided_by === "floats") lines.push(["", t.byFloats]);
    return lines
      .map(
        ([kind, text, symbol = "alert-circle"]) =>
          `<div class="${kind}">${kind ? icon(symbol) : ""}${esc(name)}: ${esc(text)}</div>`,
      )
      .join("");
  }

  _isLow(place) {
    return this._state(place?.low_water)?.state === "on";
  }

  _locked(well, reservoir) {
    const source = this._state(reservoir ? reservoir.reservoir_state : well?.status);
    return source?.attributes.consumers_locked
      ? `<div class="bad">${icon("valve-closed")}${esc(this._t.locked)}</div>`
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
    const moving = [well?.pumping, reservoir?.outlet_pumping].some(
      (id) => this._state(id)?.state === "on",
    );
    const sign = problem ? icon("alert-circle") : moving ? DOT : "";
    return `<div class="status${problem ? " problem" : ""}"><b>${sign}${esc(name)}: ${esc(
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
          `<path class="post" stroke-width="4" d="M${x} 104v-9"/><g>${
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

// --- Irrigation -------------------------------------------------------------

const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const DAY_MINUTES = 1440;
const WEEK_MINUTES = 7 * DAY_MINUTES;
const COLORS = [
  ...["#4fa3e0", "#e0a13a", "#63b56b", "#b583d9", "#e07a6a", "#3fb8ae"],
  ...["#c9b63c", "#8c9be8", "#d975a8", "#8fae4a", "#a9826a", "#8a97a3"],
];
const CONDITIONS = ["skip_rain", "stop_rain", "skip_wet", "skip_forecast", "check_water"];

const toMinutes = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));
const toTime = (minutes) => {
  const value = ((Math.round(minutes) % DAY_MINUTES) + DAY_MINUTES) % DAY_MINUTES;
  return [Math.floor(value / 60), value % 60].map((part) => String(part).padStart(2, "0")).join(":");
};

/** Return the zones that run together, in the order of the steps. */
export function programSteps(program) {
  const steps = new Map();
  for (const zone of program.zones) {
    if (!(zone.minutes > 0)) continue;
    if (!steps.has(zone.order)) steps.set(zone.order, []);
    steps.get(zone.order).push(zone);
  }
  return [...steps.keys()].sort((a, b) => a - b).map((order) => steps.get(order));
}

const stepLength = (step) => Math.max(...step.map((zone) => zone.minutes));

/** Return the minutes from the first zone to the last one. */
export const programLength = (program) =>
  programSteps(program).reduce((total, step) => total + stepLength(step), 0);

/** Return the litres of a program, or null if the flow of a zone is not known. */
export function programLitres(program, flows) {
  const parts = program.zones
    .filter((zone) => zone.minutes > 0)
    .map((zone) => (flows[zone.entity_id] ? flows[zone.entity_id] * zone.minutes : null));
  return parts.length && !parts.includes(null) ? parts.reduce((a, b) => a + b, 0) : null;
}

const flowOf = (zones, flows) =>
  zones.every((id) => flows[id]) ? zones.reduce((total, id) => total + flows[id], 0) : null;

function spans(program) {
  let from = 0;
  return programSteps(program).flatMap((step) => {
    const items = step.map((zone) => ({ id: zone.entity_id, from, to: from + zone.minutes }));
    from += stepLength(step);
    return items;
  });
}

/** Find zones that run at the same time, within a program and with other programs. */
export function findOverlaps(program, others, flows, capacity) {
  const found = [];
  const judge = (zones) => {
    const flow = flowOf(zones, flows);
    // Known flows alone can already be too much.
    const least = zones.reduce((total, id) => total + (flows[id] || 0), 0);
    if (capacity && least > capacity) return { over: true, flow: least };
    return { over: false, unknown: flow === null || !capacity, flow: least };
  };
  for (const step of programSteps(program)) {
    const zones = step.map((zone) => zone.entity_id);
    if (zones.length > 1) found.push({ zones, ...judge(zones) });
  }
  const mine = spans(program);
  for (const other of others) {
    const theirs = spans(other);
    let worst = null;
    for (const day of program.days) {
      for (const otherDay of other.days) {
        const apart =
          (otherDay - day) * DAY_MINUTES + toMinutes(other.start) - toMinutes(program.start);
        const half = WEEK_MINUTES / 2;
        const shift = ((((apart + half) % WEEK_MINUTES) + WEEK_MINUTES) % WEEK_MINUTES) - half;
        const moved = theirs.map(({ id, from, to }) => ({ id, from: from + shift, to: to + shift }));
        // The flow only grows when a zone opens, so these moments are enough.
        for (const { from: at } of [...mine, ...moved]) {
          const open = (items) => items.filter((z) => z.from <= at && at < z.to).map((z) => z.id);
          const [a, b] = [open(mine), open(moved)];
          if (!a.length || !b.length) continue;
          const zones = [...new Set([...a, ...b])];
          const result = { zones, other, ...judge(zones) };
          if (!worst || result.flow > worst.flow) worst = result;
        }
      }
    }
    if (worst) found.push(worst);
  }
  return found;
}

/** Return the date, the time and the weekday (Monday is 0) somewhere in the world. */
export function localNow(now, timeZone) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone,
      hourCycle: "h23",
      ...{ year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" },
    })
      .formatToParts(now)
      .map(({ type, value }) => [type, value]),
  );
  const date = `${parts.year}-${parts.month}-${parts.day}`;
  return {
    date,
    time: `${parts.hour}:${parts.minute}`,
    weekday: (new Date(`${date}T00:00:00Z`).getUTCDay() + 6) % 7,
  };
}

/** Return the seven dates of the week that a day belongs to. */
export function weekDates({ date, weekday }) {
  const start = new Date(`${date}T00:00:00Z`).getTime() - weekday * 86400000;
  return DAYS.map((_, day) => new Date(start + day * 86400000).toISOString().slice(0, 10));
}

/** Return the last program of today if something other than the user got in its way. */
export function lastProblem(history, date) {
  const last = history.at(-1);
  const isToday = last?.ended.slice(0, 10) === date;
  return isToday && !["done", "manual", "skipped"].includes(last.result) ? last : null;
}

/** Tell what a program does on a day of the week, or null if nothing. */
export function daySlot(program, day, date, now, { skipped, history, runs }) {
  const items = history.filter(
    (item) => item.program === program.id && item.started.slice(0, 10) === date,
  );
  const ahead = date > now.date || (date === now.date && program.start > now.time);
  const planned = program.days.includes(day);
  if (date === now.date && runs.some((run) => run.program === program.id)) {
    return { kind: "running" };
  }
  if (ahead && planned) {
    return { kind: skipped.includes(`${program.id}|${date}`) ? "skipped" : "planned" };
  }
  const last = items.findLast((item) => item.ran) || items.at(-1);
  if (last) return { kind: last.ran ? "ran" : "not", item: last };
  return planned ? { kind: "past" } : null;
}

class ZapnyIrrigationCard extends BaseCard {
  static getConfigForm() {
    const labels = texts(document.documentElement.lang).irrigation.form;
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "device", selector: { device: { filter: DEVICES } } },
      ],
      computeLabel: (schema) => labels[schema.name],
    };
  }

  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    if (config.device !== undefined && typeof config.device !== "string") {
      throw new Error('"device" must be the ID of one device');
    }
    this._config = config;
    this._refresh();
  }

  getCardSize() {
    return 7;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 9 };
  }

  _listen() {
    this._card.addEventListener("pointerdown", (event) => this._onPress(event));
    for (const name of ["pointerup", "pointerleave", "pointercancel"]) {
      this._card.addEventListener(name, () => clearTimeout(this._hold));
    }
    this._card.addEventListener("contextmenu", (event) => {
      if (event.target.closest('[data-act="minutes"]')) event.preventDefault();
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._hold);
  }

  /** Holding plus or minus changes the minutes quickly. */
  _onPress(event) {
    clearTimeout(this._hold);
    this._held = false;
    const button = event.target.closest('[data-act="minutes"]');
    if (!button || event.button) return;
    const { zone, step } = button.dataset;
    const repeat = () => {
      if (!this._draft) return;
      this._held = true;
      this._setMinutes(zone, this._zone(zone).minutes + Number(step));
      this._refresh();
      this._hold = setTimeout(repeat, 90);
    };
    this._hold = setTimeout(repeat, 450);
  }

  // --- Data -----------------------------------------------------------------

  /** Return the entities of the irrigation by their translation keys. */
  _find() {
    const parts = {};
    for (const entity of Object.values(this._hass.entities || {})) {
      if (!DOMAINS.includes(entity.platform) || !entity.device_id) continue;
      if (this._config.device && entity.device_id !== this._config.device) continue;
      parts[entity.device_id] ??= {};
      parts[entity.device_id][entity.translation_key] = entity.entity_id;
    }
    return Object.values(parts).find((part) => part.irrigation);
  }

  _watched() {
    this._ids = this._find();
    if (!this._ids) return [];
    const info = this._state(this._ids.irrigation)?.attributes || {};
    return [
      ...Object.values(this._ids),
      ...(info.zones || []).map((zone) => zone.entity_id),
      ...[info.rain_sensor, info.wet_sensor].filter(Boolean),
    ];
  }

  get _info() {
    return this._state(this._ids?.irrigation)?.attributes;
  }

  /** Return the saved programs, with the one that is being edited as it would be. */
  _programs() {
    const draft = this._draft;
    const programs = this._info.programs.map((item) => (item.id === draft?.id ? draft : item));
    if (draft && !draft.id) programs.push(draft);
    return programs.sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
  }

  _names(ids) {
    return ids.map((id) => this._zoneNames[id] || id).join(", ");
  }

  _isOn(key) {
    return this._state(this._ids[key])?.state === "on";
  }

  // --- Events ---------------------------------------------------------------

  _act(service, data = {}) {
    const domain = this._hass.entities[this._ids.irrigation].platform;
    return this._call(domain, service, null, { config_entry: this._info.system_id, ...data });
  }

  _edit(program, day) {
    this._error = false;
    this._day = day;
    this._draft = structuredClone(
      program || {
        name: this._t.irrigation.newName,
        start: "05:00",
        days: [day],
        zones: [],
      },
    );
    this._saved = program ? JSON.stringify(program) : null;
  }

  _zone(entityId) {
    const { zones } = this._draft;
    let zone = zones.find((item) => item.entity_id === entityId);
    if (!zone) {
      zone = { entity_id: entityId, minutes: 0, order: 1 };
      zones.push(zone);
    }
    return zone;
  }

  _setMinutes(entityId, minutes) {
    const zone = this._zone(entityId);
    if (!zone.minutes) {
      const used = this._draft.zones.filter((item) => item.minutes > 0);
      zone.order = Math.max(0, ...used.map((item) => item.order)) + 1;
    }
    zone.minutes = Math.min(600, Math.max(0, minutes));
  }

  _onClick(event) {
    const button = event.target.closest("button");
    if (!button) return;
    const { act, program: id, day, zone, step } = button.dataset;
    const info = this._info;
    const program = info?.programs.find((item) => item.id === id);
    const draft = this._draft;
    const date = info && weekDates(this._clock())[this._day];
    const actions = {
      open: () => {
        const isOpen = draft?.id === id && this._day === Number(day);
        if (isOpen) this._draft = null;
        else if (draft?.id === id) this._day = Number(day);
        else if (this._mayLeave()) this._edit(program, Number(day));
      },
      add: () => {
        if (draft?.id !== id) {
          if (!this._mayLeave()) return;
          this._edit(program, Number(day));
        }
        this._day = Number(day);
        this._draft.days = [...this._draft.days, Number(day)].sort();
      },
      new: () => this._edit(null, this._clock().weekday),
      close: () => {
        if (this._mayLeave()) this._draft = null;
      },
      day: () => {
        const chosen = Number(day);
        draft.days = draft.days.includes(chosen)
          ? draft.days.filter((item) => item !== chosen)
          : [...draft.days, chosen].sort();
      },
      // After holding, the final click would add one more.
      minutes: () => this._held || this._setMinutes(zone, this._zone(zone).minutes + Number(step)),
      save: () => this._save(),
      delete: () => {
        if (!confirm(this._t.irrigation.confirmDelete(draft.name))) return;
        this._act("delete_program", { program: draft.id }).then((done) => {
          if (done) this._draft = null;
          this._refresh();
        });
      },
      skip: () => this._act("skip_program", { program: draft.id, date, skip: step === "1" }),
      skipNext: () =>
        this._act("skip_program", {
          program: info.next_program,
          date: info.next_start.slice(0, 10),
          skip: true,
        }),
      run: () => this._act("run_program", { program: id }),
      stop: () => this._act("stop_irrigation"),
      nextZone: () => this._act("next_step"),
      enable: () => this._call("switch", "turn_on", this._ids.enabled, {}),
    };
    actions[act]?.();
    this._held = false;
    this._refresh();
  }

  _isChanged() {
    return Boolean(this._draft) && JSON.stringify(this._draft) !== this._saved;
  }

  _mayLeave() {
    return !this._isChanged() || confirm(this._t.irrigation.discard);
  }

  async _save() {
    const { id, name, start, days, zones } = this._draft;
    const known = new Set(this._info.zones.map((zone) => zone.entity_id));
    const done = await this._act("save_program", {
      ...(id ? { program: id } : {}),
      name: name.trim() || this._t.irrigation.newName,
      start,
      days: days.map((day) => DAYS[day]),
      // A zone that was removed from the integration would be refused.
      zones: zones.filter((zone) => zone.minutes > 0 && known.has(zone.entity_id)),
    });
    if (done) this._draft = null;
    this._refresh();
  }

  _onChange(event) {
    const field = event.target;
    const { field: name, zone, set: entityId } = field.dataset;
    if (entityId) {
      const domain = entityId.split(".")[0];
      const old = this._state(entityId)?.state;
      if (domain === "switch") {
        this._call(domain, field.checked ? "turn_on" : "turn_off", entityId, {}, () => {
          field.checked = old === "on";
        });
      } else if (field.value !== "" && field.checkValidity()) {
        this._call(domain, "set_value", entityId, { value: Number(field.value) }, () => {
          field.value = old;
        });
      } else {
        field.reportValidity();
        field.value = old;
      }
      return;
    }
    if (name === "flow") {
      if (!field.checkValidity()) {
        field.reportValidity();
        return;
      }
      this._act("set_flow", { zone, ...(field.value ? { flow: Number(field.value) } : {}) });
      return;
    }
    if (!this._draft) return;
    if (name === "minutes") {
      this._setMinutes(zone, Math.round(Number(field.value)) || 0);
      field.value = this._zone(zone).minutes;
    } else if (name === "order") this._zone(zone).order = Number(field.value);
    else if (field.value) this._draft[name] = field.value;
    else field.value = this._draft[name];
    this._refresh();
  }

  // --- Rendering ------------------------------------------------------------

  _clock() {
    return localNow(new Date(), this._hass.config?.time_zone);
  }

  _content() {
    const t = this._t.irrigation;
    const title = `<header><h2>${esc(this._config.title || t.title)}</h2></header>`;
    if (!this._ids) return `${title}<div class="empty">${esc(t.none)}${guide(this._t)}</div>`;
    const info = this._info;
    if (!info?.programs) return `${title}<div class="empty">${esc(this._t.unavailable)}</div>`;
    const ids = info.zones.map((zone) => zone.entity_id);
    const names = shortNames(ids.map((id) => entityName(this._hass, id)));
    this._zoneNames = Object.fromEntries(ids.map((id, index) => [id, names[index]]));
    this._colors = Object.fromEntries(
      ids.map((id, index) => [id, COLORS[index % COLORS.length]]),
    );
    this._flows = Object.fromEntries(info.zones.map((zone) => [zone.entity_id, zone.flow]));
    this._capacity = num(this._state(this._ids.capacity)) || 0;
    // The remaining time and the current day change without any new state.
    this._recheck = setTimeout(() => this._refresh(), info.runs.length ? 10000 : 60000);
    return `${title}${this._now(info, t)}${this._week(info, t)}${this._editor(info, t)}${
      this._draft
        ? ""
        : `<button class="button wide" data-act="new">${esc(t.add)}</button>`
    }${this._conditions(info, t)}${this._options(info, t)}`;
  }

  _button(act, label, kind = "", more = "") {
    return `<button class="button ${kind}" data-act="${act}" ${more}>${esc(label)}</button>`;
  }

  _strip(program, done = Infinity) {
    return programSteps(program)
      .map(
        (step, index) =>
          `<span class="${index < done ? "" : "ahead"}" style="flex:${stepLength(step)}">${step
            .map((zone) => `<i style="background:${this._colors[zone.entity_id] || "#888"}"></i>`)
            .join("")}</span>`,
      )
      .join("");
  }

  _now(info, t) {
    const parts = info.runs.map((run) => {
      const left = Math.max(0, Math.ceil((new Date(run.step_ends) - Date.now()) / 60000));
      const next = run.steps[run.step + 1];
      const program = {
        zones: run.steps.flatMap((step, order) =>
          Object.entries(step).map(([id, seconds]) => ({
            entity_id: id,
            minutes: seconds / 60,
            order,
          })),
        ),
      };
      const details = [
        t.left(left),
        next ? t.then(this._names(Object.keys(next))) : "",
        // Written by the integration in its own time zone.
        t.ends(run.ends.slice(11, 16)),
        run.litres ? `${this._number(run.litres, 0)}\u00a0L` : "",
      ];
      return `<b>${DOT}${esc(t.watering(this._names(run.open)))}</b><small>${esc(
        details.filter(Boolean).join(" · "),
      )}</small><div class="progress zones">${this._strip(program, run.step + 1)}</div>`;
    });
    const problem = !info.runs.length && lastProblem(info.history, this._clock().date);
    if (problem) {
      const text = problem.ran ? t.stopped : t.notStarted;
      const time = (problem.ran ? problem.ended : problem.started).slice(11, 16);
      const reason = t.reasons[problem.result] || problem.result;
      parts.push(
        `<p class="warning">${icon("alert")}<span>${esc(text(time, problem.name, reason))}</span></p>`,
      );
    }
    let buttons = "";
    if (info.runs.length) {
      buttons = this._button("stop", t.stop, "danger") + this._button("nextZone", t.nextZone);
    } else if (!this._isOn("enabled")) {
      parts.push(`<b>${esc(t.isOff)}</b>`);
      buttons = this._button("enable", t.turnOn, "main");
    } else if (info.next_start) {
      const program = info.programs.find((item) => item.id === info.next_program);
      const today = this._clock();
      const date = info.next_start.slice(0, 10);
      const days = Math.round((new Date(date) - new Date(today.date)) / 86400000);
      const day = [t.todayAt, t.tomorrow][days] || this._dayName(date, "long");
      const litres = programLitres(program, this._flows);
      const reason = days < 2 && info.blocked;
      // The well can refill the reservoir until a later day.
      const shortage = days < 2 && reason !== "water" ? this._shortage(litres, info, t) : "";
      const steps = programSteps(program).map((step) => step.map((zone) => zone.entity_id));
      const first =
        steps.length > 1 && info.waiting?.find((id) => steps.some((step) => step.includes(id)));
      const needs = [
        t.needs(programLength(program), litres && this._number(litres, 0)),
        info.stored === null ? "" : t.stored(this._number(info.stored, 0)),
      ];
      parts.push(
        `<b>${esc(t.next(day, info.next_start.slice(11, 16), program.name))}</b>`,
        `<small class="${shortage ? "caution" : ""}">${shortage ? icon("water-alert") : ""}${esc(
          shortage || needs.filter(Boolean).join(", "),
        )}</small>`,
        first ? `<small>${esc(t.first(this._names([first])))}</small>` : "",
        reason
          ? `<small class="bad">${icon("alert-circle")}${esc(t.wouldNot(t.reasons[reason] || reason))}</small>`
          : "",
      );
      buttons =
        this._button("run", t.start, "", `data-program="${esc(program.id)}"`) +
        this._button("skipNext", t.skipNext);
    } else parts.push(`<b>${esc(t.noPlan)}</b>`);
    if (this._error) parts.push(`<small class="bad">${esc(t.failed)}</small>`);
    return `<div class="now">${parts.join("")}${
      buttons ? `<div class="actions">${buttons}</div>` : ""
    }</div>`;
  }

  _shortage(litres, info, t) {
    if (!litres || info.stored === null || litres <= info.stored) return "";
    return t.mayNotLast(this._number(litres, 0), this._number(info.stored, 0));
  }

  _dayName(date, style) {
    const language = this._hass.locale?.language || "en";
    return new Intl.DateTimeFormat(language, { weekday: style, timeZone: "UTC" }).format(
      new Date(`${date}T00:00:00Z`),
    );
  }

  _week(info, t) {
    const now = this._clock();
    const dates = weekDates(now);
    const programs = this._programs();
    const marked = new Set(
      programs.filter((program) =>
        findOverlaps(
          program,
          programs.filter((item) => item !== program),
          this._flows,
          this._capacity,
        ).some((item) => item.over),
      ),
    );
    const slot = (program, day) => {
      const data = `data-program="${esc(program.id)}" data-day="${day}"`;
      const label = `${program.name}, ${this._dayName(dates[day], "long")}`;
      const found = daySlot(program, day, dates[day], now, info);
      if (!found) {
        return `<button class="slot empty-slot" data-act="add" ${data} aria-label="${esc(
          `${t.add}: ${label}`,
        )}">+</button>`;
      }
      const { kind, item } = found;
      let text = `${programLength(program)} min`;
      if (kind === "running" || kind === "skipped") text = t.results[kind];
      else if (kind === "not") text = t.results[item.result];
      else if (kind === "ran") {
        const litres = item.litres ? `${this._number(item.litres, 0)} L` : "";
        text = item.result === "done" ? litres || t.results.done : t.results[item.result];
      }
      const isChosen = this._draft && this._draft.id === program.id && this._day === day;
      const classes = [
        "slot",
        kind === "running" ? "running" : "",
        ["not", "skipped"].includes(kind) ? "not" : "",
        ["past", "ran", "not"].includes(kind) ? "past" : "",
        isChosen ? "chosen" : "",
      ];
      return `<button class="${classes.filter(Boolean).join(" ")}" data-act="open" ${data} aria-label="${esc(
        `${label}, ${program.start}, ${text}`,
      )}"><b>${esc(program.start)}</b><small>${esc(text)}</small><span class="zones" style="flex-direction:row">${this._strip(
        program,
      )}</span>${marked.has(program) && kind !== "ran" ? '<em aria-hidden="true">!</em>' : ""}</button>`;
    };
    if (!programs.length) return "";
    const columns = dates.map(
      (date, day) =>
        `<div class="day ${date === now.date ? "today" : ""}"><h3>${esc(
          date === now.date ? t.today : this._dayName(date, "short"),
        )}</h3>${programs.map((program) => slot(program, day)).join("")}</div>`,
    );
    const litres = programs.map((item) => programLitres(item, this._flows));
    const total = programs.reduce((sum, item, i) => sum + litres[i] * item.days.length, 0);
    const notes = [
      litres.includes(null) || !total ? "" : t.week(this._number(total, 0)),
      t.hint,
      marked.size ? t.mark : "",
    ];
    return `<div class="week-box"><div class="week">${columns.join("")}</div></div>${this._legend(
      info,
      programs,
    )}<p class="note">${esc(
      notes.filter(Boolean).join(" "),
    )}</p>`;
  }

  /** Tell which color is which zone. The editor shows the same next to its fields. */
  _legend(info, programs) {
    if (this._draft) return "";
    const used = new Set(
      programs.flatMap((item) => programSteps(item).flat().map((zone) => zone.entity_id)),
    );
    const open = new Set(info.runs.flatMap((run) => run.open));
    const items = info.zones
      .map((zone) => zone.entity_id)
      .filter((id) => used.has(id) || open.has(id))
      .map(
        (id) =>
          `<span class="${open.has(id) ? "open" : ""}"><i style="background:${
            this._colors[id]
          }"></i>${esc(this._zoneNames[id])}</span>`,
      );
    return `<div class="legend">${items.join("")}</div>`;
  }

  _editor(info, t) {
    const draft = this._draft;
    if (!draft) return "";
    const now = this._clock();
    const dates = weekDates(now);
    const zones = info.zones.map(({ entity_id: id, flow }) => ({
      id,
      flow,
      ...(draft.zones.find((zone) => zone.entity_id === id) || { minutes: 0, order: 1 }),
    }));
    const used = zones.filter((zone) => zone.minutes > 0);
    const orders = Math.max(used.length, ...used.map((zone) => zone.order));
    const rows = zones.map((zone) => {
      const name = esc(this._zoneNames[zone.id]);
      const data = `data-zone="${esc(zone.id)}"`;
      const options = Array.from({ length: orders }, (_, index) => index + 1).map(
        (order) =>
          `<option value="${order}" ${order === zone.order ? "selected" : ""}>${order}.</option>`,
      );
      const isUsed = zone.minutes > 0;
      return `<div class="zone ${isUsed ? "" : "unused"}"><span><i style="background:${
        this._colors[zone.id]
      }"></i>${name}${zone.flow ? `<small>${this._number(zone.flow, 1)} L/min</small>` : ""}</span>${
        isUsed
          ? `<select data-field="order" ${data} aria-label="${name}: ${esc(t.order)}">${options.join("")}</select>`
          : ""
      }<button class="button" data-act="minutes" data-step="-1" ${data} aria-label="${name}: −1">−</button><input type="number" inputmode="numeric" min="0" max="600" step="any" value="${
        zone.minutes
      }" data-field="minutes" ${data} aria-label="${name}: ${esc(t.minutes)}"><button class="button" data-act="minutes" data-step="1" ${data} aria-label="${name}: +1">+</button></div>`;
    });
    const minutes = programLength(draft);
    const litres = programLitres(draft, this._flows);
    const others = info.programs.filter((item) => item.id !== draft.id);
    const warnings = findOverlaps(draft, others, this._flows, this._capacity).map((item) => {
      const flow = this._number(item.flow, 0);
      const limit = this._number(this._capacity, 0);
      if (item.over) {
        return item.other
          ? t.overlapOver(item.other.name, flow, limit)
          : t.over(this._names(item.zones), flow, limit);
      }
      if (item.other) return t.overlap(item.other.name);
      return item.unknown ? t.together(this._names(item.zones)) : "";
    });
    const missing = !draft.days.length ? t.needDays : !used.length ? t.needZones : "";
    const total = [t.total(minutes, toTime(toMinutes(draft.start) + minutes))];
    if (litres) total.push(t.about(this._number(litres, 0)));
    const shortage = this._shortage(litres, info, t);
    const date = dates[this._day];
    const isChanged = this._isChanged();
    const isSkipped = info.skipped.includes(`${draft.id}|${date}`);
    const isAhead = date > now.date || (date === now.date && draft.start > now.time);
    const long = date === now.date ? t.todayAt : t.accusative?.[this._day] || this._dayName(date, "long");
    // Only what is already saved can be started or skipped.
    const saved = draft.id && !isChanged;
    return `<section class="editor"><div class="fields"><input type="text" maxlength="60" value="${esc(
      draft.name,
    )}" data-field="name" aria-label="${esc(t.name)}"><input type="time" value="${esc(
      draft.start,
    )}" data-field="start" aria-label="${esc(t.startsAt)}"></div><div class="days">${dates
      .map((item, day) =>
        this._button(
          "day",
          this._dayName(item, "short"),
          "",
          `data-day="${day}" aria-pressed="${draft.days.includes(day)}" aria-label="${esc(
            this._dayName(item, "long"),
          )}"`,
        ),
      )
      .join("")}</div><p class="note">${esc(t.orderHint)}</p>${rows.join("")}<p class="note">${esc(
      missing || `${total.join(", ")}.${shortage && ` ${shortage}`}`,
    )}</p>${warnings
      .filter(Boolean)
      .map((text) => `<p class="warning">${icon("alert")}<span>${esc(text)}</span></p>`)
      .join("")}${
      saved && isAhead && draft.days.includes(this._day)
        ? this._button(
            "skip",
            isSkipped ? t.unskipDay(long) : t.skipDay(long),
            "wide",
            `data-step="${isSkipped ? 0 : 1}"`,
          )
        : ""
    }${
      saved && !missing
        ? this._button("run", t.start, "wide", `data-program="${esc(draft.id)}"`)
        : ""
    }<div class="actions">${draft.id ? this._button("delete", t.delete, "warn") : ""}${this._button(
      "close",
      t.cancel,
    )}${this._button("save", t.save, "main", isChanged && !missing ? "" : "disabled")}</div>${
      this._error ? `<p class="note bad">${esc(t.failed)}</p>` : ""
    }</section>`;
  }

  _input(key, label) {
    const id = this._ids[key];
    const state = this._state(id);
    const { min, max } = state?.attributes || {};
    return `<input type="number" inputmode="decimal" step="any" min="${esc(min)}" max="${esc(
      max,
    )}" value="${esc(state?.state)}" data-set="${esc(id)}" aria-label="${esc(label)}" ${
      known(state) ? "" : "disabled"
    }>`;
  }

  _conditions(info, t) {
    const keys = CONDITIONS.filter((key) => this._ids[key]);
    const sensor = (id) => {
      const state = this._state(id);
      return state ? `${this._name(id)}: ${this._format(state)}` : "";
    };
    const hours = this._state(this._ids.forecast_hours)?.state;
    const hints = {
      skip_rain: sensor(info.rain_sensor),
      stop_rain: t.rest,
      skip_wet: sensor(info.wet_sensor),
      skip_forecast:
        info.expected_rain === null
          ? t.noForecast
          : t.expected(this._number(info.expected_rain, 1), this._number(Number(hours), 0)),
      check_water: t.waterHint,
    };
    const rows = keys.map((key) => {
      const limits =
        key === "skip_forecast"
          ? `<div class="limits">${esc(t.within)} ${this._input("forecast_hours", t.within)} ${esc(
              t.hours,
            )} ${this._input("forecast_rain", "mm")} mm</div>`
          : "";
      return `<div class="condition"><input type="checkbox" id="${key}" ${
        this._isOn(key) ? "checked" : ""
      } data-set="${esc(this._ids[key])}"><div><label for="${key}">${esc(t[key])}</label><small>${esc(
        hints[key],
      )}</small>${limits}</div></div>`;
    });
    const on = keys.filter((key) => this._isOn(key)).length;
    return `<details><summary>${esc(t.conditions)}<span>${esc(
      t.count(on, keys.length),
    )}</span></summary><div>${rows.join("")}</div>${
      keys.length < CONDITIONS.length ? `<p class="note">${esc(t.moreSensors)}</p>` : ""
    }</details>`;
  }

  _options(info, t) {
    const rows = info.zones.map(({ entity_id: id, flow, entered }) => {
      const name = esc(this._zoneNames[id]);
      const learned = !entered && flow ? `${t.learned}: ${this._number(flow, 1)} L/min` : "";
      return `<label class="row"><span>${name}<small>${esc(learned)}</small></span><span class="field"><input type="number" inputmode="decimal" step="any" min="0" max="1000" value="${
        entered ? flow : ""
      }" data-field="flow" data-zone="${esc(id)}">L/min</span></label>`;
    });
    return `<details><summary>${esc(t.settings)}</summary><div><label class="row"><span>${esc(
      t.enabled,
    )}</span><span class="field"><input type="checkbox" ${
      this._isOn("enabled") ? "checked" : ""
    } data-set="${esc(this._ids.enabled)}"></span></label><div class="row"><span>${esc(
      t.capacity,
    )}</span><span class="field">${this._input("capacity", t.capacity)}L/min</span></div><p class="note" style="padding:8px 0">${esc(
      t.flows,
    )}</p>${rows.join("")}</div></details>`;
  }
}

export const CARDS = [
  [
    "zapny-well-card",
    ZapnyWellCard,
    "Zapny Well Card",
    "Wells, reservoirs and pumps of the Zapny Well integration",
  ],
  [
    "zapny-irrigation-card",
    ZapnyIrrigationCard,
    "Zapny Irrigation Card",
    "The weekly irrigation plan of the Zapny Well integration",
  ],
];

// Dashboards made until version 0.6 use these types.
export const FORMER_TYPES = {
  "garden-well-card": ZapnyWellCard,
  "garden-irrigation-card": ZapnyIrrigationCard,
};

if (globalThis.customElements && !customElements.get("zapny-well-card")) {
  window.customCards = window.customCards || [];
  for (const [type, card, name, description] of CARDS) {
    customElements.define(type, card);
    window.customCards.push({
      type,
      name,
      description,
      preview: true,
      documentationURL: "https://github.com/zapny-ha/zapny-well-card",
    });
  }
  for (const [type, card] of Object.entries(FORMER_TYPES)) {
    // One class can have only one name.
    if (!customElements.get(type)) customElements.define(type, class extends card {});
  }
  console.info(`zapny-well-card ${VERSION}`);
}

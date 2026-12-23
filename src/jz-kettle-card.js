/* jz-kettle-card @@VERSION@@ - https://github.com/joazito/jz-kettle-card - MIT licence
 * Built by tools/build.py from src/jz-kettle-card.js and models/. Edit those, not the file in dist/. */
(() => {
const VERSION = "@@VERSION@@";
const MODELS = /*@@MODELS@@*/{};

const TEXT = {
  en: {
    idle: "Idle", heating: "Heating", heating_to: "Heating to {t}", boiling: "Boiling", keep_warm: "Keeping warm", cooling_down: "Cooling down",
    lifted: "Off the base", offline: "Unavailable", stop: "Stop", start: "Start", boil: "Boil", heat_to: "Heat to {t}", confirm: "Water inside? Tap to confirm",
    keep: "Keep warm", quiet: "Do not disturb", temperature: "Temperature", duration: "Duration", less: "less", more: "more",
    green: "Green tea", white: "White tea", coffee: "Coffee", starting: "Starting…", stopping: "Stopping…", failed: "No answer from the kettle", details: "Temperature details",
  },
  pt: {
    idle: "Parada", heating: "A aquecer", heating_to: "A aquecer até {t}", boiling: "A ferver", keep_warm: "A manter quente", cooling_down: "A arrefecer",
    lifted: "Fora da base", offline: "Sem ligação", stop: "Parar", start: "Ligar", boil: "Ferver", heat_to: "Aquecer a {t}", confirm: "Tem água? Toca para confirmar",
    keep: "Manter quente", quiet: "Não incomodar", temperature: "Temperatura", duration: "Duração", less: "menos", more: "mais",
    green: "Chá verde", white: "Chá branco", coffee: "Café", starting: "A ligar…", stopping: "A parar…", failed: "A chaleira não respondeu", details: "Detalhes da temperatura",
  },
  es: {
    idle: "En reposo", heating: "Calentando", heating_to: "Calentando a {t}", boiling: "Hirviendo", keep_warm: "Manteniendo caliente", cooling_down: "Enfriándose",
    lifted: "Fuera de la base", offline: "No disponible", stop: "Parar", start: "Encender", boil: "Hervir", heat_to: "Calentar a {t}", confirm: "¿Tiene agua? Confirmar",
    keep: "Mantener caliente", quiet: "No molestar", temperature: "Temperatura", duration: "Duración", less: "menos", more: "más",
    green: "Té verde", white: "Té blanco", coffee: "Café", starting: "Encendiendo…", stopping: "Parando…", failed: "El hervidor no responde", details: "Detalles de la temperatura",
  },
  fr: {
    idle: "En veille", heating: "En chauffe", heating_to: "Chauffe à {t}", boiling: "En ébullition", keep_warm: "Maintien au chaud", cooling_down: "Refroidissement",
    lifted: "Hors du socle", offline: "Indisponible", stop: "Arrêter", start: "Démarrer", boil: "Faire bouillir", heat_to: "Chauffer à {t}", confirm: "Il y a de l'eau ? Confirmer",
    keep: "Garder au chaud", quiet: "Ne pas déranger", temperature: "Température", duration: "Durée", less: "moins", more: "plus",
    green: "Thé vert", white: "Thé blanc", coffee: "Café", starting: "Démarrage…", stopping: "Arrêt…", failed: "La bouilloire ne répond pas", details: "Détails de la température",
  },
  de: {
    idle: "Bereit", heating: "Heizt", heating_to: "Heizt auf {t}", boiling: "Kocht", keep_warm: "Hält warm", cooling_down: "Kühlt ab",
    lifted: "Nicht auf der Basis", offline: "Nicht verfügbar", stop: "Stopp", start: "Start", boil: "Kochen", heat_to: "Auf {t} erhitzen", confirm: "Wasser drin? Bestätigen",
    keep: "Warmhalten", quiet: "Nicht stören", temperature: "Temperatur", duration: "Dauer", less: "weniger", more: "mehr",
    green: "Grüner Tee", white: "Weißer Tee", coffee: "Kaffee", starting: "Startet…", stopping: "Stoppt…", failed: "Wasserkocher antwortet nicht", details: "Temperaturdetails",
  },
  it: {
    idle: "Inattivo", heating: "In riscaldamento", heating_to: "Riscalda a {t}", boiling: "In ebollizione", keep_warm: "Mantiene in caldo", cooling_down: "In raffreddamento",
    lifted: "Fuori dalla base", offline: "Non disponibile", stop: "Ferma", start: "Avvia", boil: "Bollire", heat_to: "Scalda a {t}", confirm: "C'è acqua? Conferma",
    keep: "Tieni in caldo", quiet: "Non disturbare", temperature: "Temperatura", duration: "Durata", less: "meno", more: "più",
    green: "Tè verde", white: "Tè bianco", coffee: "Caffè", starting: "Avvio…", stopping: "Arresto…", failed: "Il bollitore non risponde", details: "Dettagli della temperatura",
  },
  nl: {
    idle: "Inactief", heating: "Verwarmt", heating_to: "Verwarmt tot {t}", boiling: "Kookt", keep_warm: "Houdt warm", cooling_down: "Koelt af",
    lifted: "Van de basis", offline: "Niet beschikbaar", stop: "Stop", start: "Start", boil: "Koken", heat_to: "Verwarm tot {t}", confirm: "Zit er water in? Bevestig",
    keep: "Warmhouden", quiet: "Niet storen", temperature: "Temperatuur", duration: "Duur", less: "minder", more: "meer",
    green: "Groene thee", white: "Witte thee", coffee: "Koffie", starting: "Starten…", stopping: "Stoppen…", failed: "Waterkoker reageert niet", details: "Temperatuurdetails",
  },
};

const LEN = 2 * Math.PI * 100 * 0.75; // length of the 270-degree dial arc
const ICON = {
  minus: "M19,13H5V11H19V13Z",
  plus: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z",
  keep_warm: "M8.5 4.5L5.4 9.5L8.5 14.7L5.2 20.5L3.4 19.6L6.1 14.7L3 9.5L6.7 3.6L8.5 4.5M14.7 4.4L11.6 9.5L14.7 14.5L11.4 20.3L9.6 19.4L12.3 14.5L9.2 9.5L12.9 3.5L14.7 4.4M21 4.4L17.9 9.5L21 14.5L17.7 20.3L15.9 19.4L18.6 14.5L15.5 9.5L19.2 3.5L21 4.4",
  do_not_disturb: "M22.11,21.46L2.39,1.73L1.11,3L5.83,7.72C5.29,8.73 5,9.86 5,11V17L3,19V20H18.11L20.84,22.73L22.11,21.46M7,18V11C7,10.39 7.11,9.79 7.34,9.23L16.11,18H7M10,21H14A2,2 0 0,1 12,23A2,2 0 0,1 10,21M8.29,5.09C8.82,4.75 9.4,4.5 10,4.29C10,4.19 10,4.1 10,4A2,2 0 0,1 12,2A2,2 0 0,1 14,4C14,4.1 14,4.19 14,4.29C16.97,5.17 19,7.9 19,11V15.8L17,13.8V11A5,5 0 0,0 12,6C11.22,6 10.45,6.2 9.76,6.56L8.29,5.09Z",
};
const ENTITIES = ["temperature", "status", "switch", "target", "lifted", "keep_warm", "keep_warm_temperature", "keep_warm_time", "do_not_disturb"];
const MISSING = [undefined, null, "", "unknown", "unavailable"];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const svg = (n) => `<svg class="i" viewBox="0 0 24 24"><path d="${ICON[n]}"/></svg>`;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const list = (v) => (Array.isArray(v) ? v : String(v).split(",")).map((x) => String(x).trim().toLowerCase().replace(/[ -]/g, "_")).filter(Boolean);
const number = (v) => (MISSING.includes(v) ? NaN : Number(v));

// Colour for a temperature in Celsius: grey below 40, lime at 40, yellow at 54, orange at 75, red at 100.
const tempColor = (t) => {
  if (!(t >= 40)) return "#8a8a8a";
  const h = 75 - (Math.min(t, 100) - 40) * 1.25;
  return `rgb(${Math.round(255 * Math.min(1, 2 - h / 60))},${Math.round(255 * Math.min(1, h / 60))},30)`;
};

// Seven-segment digits, for models with a display; segments a-g
const SEG = { a: "M.1 0H.52", b: "M.62 .08V.5", c: "M.62 .66V1.08", d: "M.1 1.16H.52", e: "M0 .66V1.08", f: "M0 .08V.5", g: "M.1 .58H.52" };
const DIGIT = ["abcdef", "bc", "abged", "abgcd", "fgbc", "afgcd", "afgedc", "abc", "abcdefg", "abcdfg"];
const digits = (n) => {
  const t = String(n), w = t.length * .9 - .28;
  return [...t].map((c, i) => `<path transform="translate(${(i * .9 - w / 2).toFixed(2)} -.58)" d="${[...DIGIT[c]].map((k) => SEG[k]).join("")}"/>`).join("");
};

// Bubbles: position across the body (0-1), size, duration factor, start offset
const BUBBLES = [[.07, 8, 1, 0], [.17, 5, .7, .5], [.26, 11, 1.2, .2], [.34, 6, .85, .75], [.42, 9, 1.05, .4], [.5, 5, .75, .1],
  [.58, 12, 1.25, .6], [.67, 7, .9, .3], [.75, 9, 1.1, .85], [.84, 6, .8, .45], [.92, 9, 1.15, .05]];

const RING = 280, MID = RING * 108 / 216, FIT = 110; // dial size, its centre, and the radius a kettle may fill, in CSS pixels

const temperatureText = `<span class="temp"><span id="temp"></span><i>°</i></span>`;

function bubbles(w, h, [x0, y0, x1, y1]) {
  const k = (x1 - x0) / 340; // sizes above are for a body about 340 units wide
  return `<svg class="paint bubs" viewBox="0 0 ${w} ${h}" style="--rise:${y0 - y1}px">${BUBBLES.map(([x, r, d, o]) =>
    `<circle class="bub" cx="${(x0 + x * (x1 - x0)).toFixed(1)}" cy="${y1}" r="${(r * k).toFixed(1)}" style="--d:${d};--o:${o}"/>`).join("")}</svg>`;
}

// The kettle inside the ring: one of the built-in models, or the user's own picture
function kettle(c) {
  const mask = (url) => `--mask:url(&quot;${esc(url)}&quot;)`;
  const paint = `<span class="paint tint"></span><span class="paint fire"></span>`;
  const steam = (x, y) => `<span class="steam" style="left:${x}%;top:${y}%"><i></i><i></i><i></i></span>`;
  if (c.image) {
    const [nx, ny] = [c.number_x ?? 50, c.number_y ?? 50];
    return `<span class="k own whole ${c.dark ? "dark" : ""}" style="left:${MID - 98}px;top:${MID - 98}px;width:196px;height:196px;${c.mask ? mask(c.mask) : ""}">
      <span class="jug"><img src="${esc(c.image)}" alt="">${c.mask ? paint + bubbles(720, 720, [60, 60, 660, 690]) : ""}
      <span style="position:absolute;left:${Number(nx)}%;top:${Number(ny)}%" class="at">${temperatureText}</span></span></span>`;
  }
  const m = MODELS[c.model];
  if (!m) return `<span class="plain">${temperatureText}</span>`;
  const [cx, cy, r] = m.circle, s = FIT / r, pc = ([x, y]) => [(x / 7.2).toFixed(2), (y / 8).toFixed(2)];
  const [nx, ny] = pc(m.number), img = (n) => (m[n] ? `<img src="${m[n]}" alt="">` : "");
  const [b0, b1, bottom] = m.base_box, shadow = `left:${(b0 / 7.2 + 2).toFixed(1)}%;width:${((b1 - b0) / 7.2 + 4).toFixed(1)}%;top:${(bottom / 8 - 8.5).toFixed(1)}%`;
  return `<span class="k ${m.dark ? "dark" : ""} ${m.picture ? "own" : ""} ${m.base ? "" : "whole"}" style="left:${(MID - cx * s).toFixed(1)}px;top:${(MID - cy * s).toFixed(1)}px;width:${(720 * s).toFixed(1)}px;height:${(800 * s).toFixed(1)}px;${mask(m.mask)}">
    <span class="shadow" style="${shadow}"></span>    ${img("base")}<span class="jug">${img("jug")}${paint}${bubbles(720, 800, m.body)}
    <span class="at" style="position:absolute;left:${nx}%;top:${ny}%">${temperatureText}</span></span>${img("front")}
    ${m.display ? `<svg viewBox="0 0 720 800"><g id="disp" transform="matrix(${m.display.join(" ")})"/></svg>` : ""}${steam(...pc(m.spout))}</span>`;
}

const STYLE = `
:host{display:block;--fg:var(--primary-text-color,#e1e1e1);--dim:var(--secondary-text-color,#9b9b9b);
  --soft:color-mix(in srgb,var(--fg) 7%,transparent);--c:#8a8a8a}
*{box-sizing:border-box}
ha-card{display:block;padding:16px;height:100%}
ha-card.bare{background:none;border:none;box-shadow:none;padding:4px 4px 8px}
.title{font-size:16px;font-weight:500;text-align:center}
.wrap{display:flex;flex-direction:column;gap:12px;max-width:400px;margin:0 auto;color:var(--fg);
  font-family:var(--ha-font-family-body,Roboto,sans-serif)}
button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;text-align:center;user-select:none}
button:focus-visible{outline:2px solid var(--fg);outline-offset:2px}
.i{width:20px;height:20px;fill:currentColor;display:block}
.dial{position:relative;width:280px;height:274px;margin:0 auto 2px}
.dial>svg{position:absolute;left:0;top:0;width:280px;height:280px;overflow:visible}
.ring circle{fill:none;stroke-width:6;stroke-linecap:round}
.track{stroke:var(--soft)}
.arc{stroke:var(--c)}
.core{position:absolute;left:16px;top:16px;width:248px;height:248px;border-radius:50%;
  background:radial-gradient(circle,color-mix(in srgb,var(--c) 38%,transparent),transparent 68%)}
.k{position:absolute}
.shadow{position:absolute;height:11%;border-radius:50%;background:rgba(0,0,0,.4);filter:blur(7px)}
.k img,.k>svg,.paint,.jug{position:absolute;left:0;top:0;width:100%;height:100%}
.own img{object-fit:contain}
.jug{isolation:isolate;transition:transform .6s ease-in,opacity .5s ease-in}
/* Off the base: the kettle leaves, and with it the temperature, which it cannot measure there */
.lift .jug{transform:translateY(-45px);opacity:0}
.lift .whole .jug{transform:none;opacity:.3}
.lift .plain .temp{opacity:.35}
.arc,.core{transition:stroke-dasharray .8s ease,stroke .8s ease,opacity .5s}
.lift .arc,.lift .core{opacity:0}
.k:not(.own) img{filter:brightness(1.12)}
.k.dark:not(.own) img{filter:brightness(.6) contrast(1.25)}
.paint{-webkit-mask:var(--mask) center/contain no-repeat;mask:var(--mask) center/contain no-repeat;transition:opacity .6s,background-color .8s}
.tint{background:linear-gradient(0deg,var(--c) 18%,color-mix(in srgb,var(--c) 22%,#fff) 74%);mix-blend-mode:multiply;opacity:.9}
.fire{background:linear-gradient(0deg,#e00000 10%,#ff7a10 85%);mix-blend-mode:multiply}
/* A black kettle can't be tinted, so it glows in the colour instead */
.dark .tint{background:linear-gradient(0deg,var(--c),color-mix(in srgb,var(--c) 45%,#000) 45%,#000 92%);mix-blend-mode:screen;opacity:.85}
.dark .fire{background:linear-gradient(0deg,#ff3a00,#d81800 45%,#4a0800 95%);mix-blend-mode:screen}
.dark .at{color:var(--jz-kettle-number-color,#fff);text-shadow:0 1px 4px rgba(0,0,0,.7)}
.cold .tint,.fire,.bubs{opacity:0}
.hot:not(.same) .fire,.hot .bubs,.hot.same .tint{opacity:1}
.bub{fill:#fff;opacity:0}
.hot .bub{animation:rise calc(var(--b,3s)*var(--d)) linear infinite;animation-delay:calc(var(--b,3s)*var(--o)*-1)}
.hot .core{animation:glow var(--g,1.6s) ease-in-out infinite}
.boil{--b:1.2s;--g:.8s}
#disp{fill:none;stroke:#fff;stroke-width:.13;stroke-linecap:round}
.steam{position:absolute;opacity:0;transition:opacity 1s}
.boil .steam{opacity:1}
.steam i{position:absolute;left:-8px;top:-14px;width:16px;height:22px;border-radius:50%;background:rgba(205,212,220,.75);filter:blur(7px);opacity:0}
.boil .steam i{animation:steam 2.4s ease-out infinite}
.steam i:nth-child(2){animation-delay:-.8s!important}.steam i:nth-child(3){animation-delay:-1.6s!important}
.temp{display:inline-block;white-space:nowrap;font-size:44px;line-height:1;letter-spacing:-1px;font-variant-numeric:tabular-nums}
.temp i{display:inline-block;vertical-align:top;margin-top:-2px;font-style:normal;font-size:.55em;line-height:1;letter-spacing:0}
.at{transform:translate(-50%,-50%);color:var(--jz-kettle-number-color,#23282c)}
.long .at .temp{font-size:36px}
.hot .at{color:#fff;text-shadow:0 1px 5px rgba(90,0,0,.55)}
/* same_colors: heating keeps the temperature's colour, only stronger, so the bubbles stand out */
.hot.same .k:not(.dark) .tint{background:linear-gradient(0deg,var(--c) 10%,color-mix(in srgb,var(--c) 60%,#fff) 90%)}
.hot.same .k:not(.dark) .at{color:var(--jz-kettle-number-color,#23282c);text-shadow:none}
/* Plain dial: the disc itself fills with bubbles while heating */
.plain{position:absolute;left:36px;top:36px;width:208px;height:208px;border-radius:50%;display:grid;place-items:center;padding-bottom:22px}
.plain+.state{top:174px;bottom:auto;font-size:14px}
.hot .plain,.hot .plain+.state{color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.45)}
.hot .plain{background:radial-gradient(circle at 25% 40%,rgba(255,255,255,.5) 0 2.5px,transparent 3.5px) 0 0/53px 47px,
    radial-gradient(circle at 70% 60%,rgba(255,255,255,.35) 0 4px,transparent 5px) 0 0/87px 62px,
    radial-gradient(circle at 45% 75%,rgba(255,255,255,.4) 0 2px,transparent 3px) 0 0/38px 39px,
    var(--disc,linear-gradient(0deg,#d50000,#ff6d00));
  animation:bubbles var(--b,3s) linear infinite,pulse var(--g,1.6s) ease-in-out infinite}
.hot.same{--disc:linear-gradient(0deg,var(--c),color-mix(in srgb,var(--c) 70%,#fff));--halo:var(--c)}
.hot.same .plain,.hot.same .plain+.state{color:#23282c;text-shadow:none}
.plain .temp{font-size:76px;font-weight:300;letter-spacing:-3px}
.state{position:absolute;left:0;right:0;bottom:0;font-size:13px;color:var(--dim)}
@keyframes rise{0%{transform:translateY(0);opacity:0}12%{opacity:.7}80%{opacity:.55}100%{transform:translateY(var(--rise));opacity:0}}
@keyframes glow{0%,100%{opacity:.55;transform:scale(.96)}50%{opacity:1;transform:scale(1.06)}}
@keyframes bubbles{from{background-position:0 0,0 0,0 0,0 0}to{background-position:0 -94px,0 -186px,0 -78px,0 0}}
@keyframes pulse{0%,100%{box-shadow:0 0 5px 0 color-mix(in srgb,var(--halo,#ff3c1e) 45%,transparent)}50%{box-shadow:0 0 26px 6px color-mix(in srgb,var(--halo,#ff3c1e) 80%,transparent)}}
@keyframes steam{0%{opacity:0;transform:translate(0,4px) scale(.5)}30%{opacity:.8}100%{opacity:0;transform:translate(-10px,-34px) scale(1.5)}}
@media (prefers-reduced-motion:reduce){.hot .core,.hot .plain,.hot .bub,.boil .steam i{animation:none}.hot .bub{opacity:.5;transform:translateY(calc(var(--o)*var(--rise)))}}
.grid{display:grid;gap:8px;grid-auto-columns:1fr;grid-auto-flow:column}
.presets{grid-auto-flow:row;grid-template-columns:repeat(var(--n),1fr)}
.tile{background:var(--soft);border-radius:18px;transition:background .2s,color .2s;min-width:0}
.preset{padding:12px 2px 11px}
.preset b{display:block;font-size:19px;font-weight:500}
small{display:block;font-size:11px;line-height:1.3;color:var(--dim);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.preset small{margin-top:2px}
.preset.on{background:color-mix(in srgb,var(--p) 24%,transparent);box-shadow:inset 0 0 0 1.5px var(--p)}
.preset.on small{color:var(--fg)}
.go{display:flex;gap:8px;align-items:center}
.round{width:52px;height:52px;flex:none;border-radius:50%;background:var(--soft);display:grid;place-items:center}
.main{flex:1;height:52px;border-radius:26px;display:grid;place-items:center;font-size:15px;font-weight:500;color:#fff;
  background:linear-gradient(90deg,#ff6d00,#e53935)}
.main.ask{background:#1e88e5}
.hot .go .round{display:none}
.hot .main{display:flex;align-items:center;justify-content:center;gap:10px;background:#e53935}
.hot .main::before{content:"";width:13px;height:13px;border-radius:3.5px;background:#fff}
/* Command sent, no answer from the kettle yet */
.waiting .go .round{display:none}
.waiting .main{display:flex;align-items:center;justify-content:center;gap:10px;cursor:default;color:var(--fg);
  background:color-mix(in srgb,var(--w) 24%,transparent);box-shadow:inset 0 0 0 1.5px var(--w);animation:blink 1.4s ease-in-out infinite}
.waiting .main::before{content:"";width:16px;height:16px;border-radius:50%;background:none;
  border:2.5px solid color-mix(in srgb,var(--w) 35%,transparent);border-top-color:var(--w);animation:spin .8s linear infinite}
.waiting .track{stroke:var(--w);animation:blink 1.4s ease-in-out infinite}
.wrap{--w:#ff6d00}.waiting.hot{--w:#e53935}
.main.fail{background:#6d4c41}
.wrap .main{padding:0 12px}
@keyframes spin{to{transform:rotate(1turn)}}
@keyframes blink{50%{opacity:.45}}
@media (prefers-reduced-motion:reduce){.waiting .main,.waiting .main::before,.waiting .track{animation:none}}
button:active{filter:brightness(1.25)}
.toggle{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 8px;color:var(--dim);font-size:13px}
.toggle.on{color:var(--fg);background:color-mix(in srgb,#ffb300 22%,transparent);box-shadow:inset 0 0 0 1.5px #ffb300}
.toggle.on .i{fill:#ffb300}
.step{padding:12px 10px;text-align:center}
.step .row{display:flex;align-items:center;justify-content:space-between;margin-top:6px}
.step .round{width:36px;height:36px}
.step b{font-size:17px;font-weight:500}
[hidden]{display:none!important}
.off{opacity:.45}
.off .arc,.off .temp i,.lift .temp i{display:none}
.off button{pointer-events:none}`;

class JzKettleCard extends HTMLElement {
  setConfig(config) {
    if (!config.temperature) throw new Error("Choose the kettle's temperature sensor ('temperature')");
    for (const k of ENTITIES) if (config[k] != null && !/^[a-z_]+\.\w+$/.test(config[k])) throw new Error(`'${k}' must be an entity, not '${config[k]}'`);
    if (config.model && config.model !== "dial" && !MODELS[config.model])
      throw new Error(`Unknown model '${config.model}'. Use dial, ${Object.keys(MODELS).join(", ")}`);
    if (config.presets && !(Array.isArray(config.presets) && config.presets.every((p) => Number.isFinite(Number(p?.temperature)))))
      throw new Error("'presets' must be a list of { temperature, name }");
    this._c = { confirm: true, ...config };
    this._heating = list(config.heating_states ?? "heating, boiling, on");
    this._boiling = list(config.boiling_states ?? "boiling");
    this._pending = {}; // values tapped here but not yet confirmed by Home Assistant
    this._target = undefined;
    this._built = undefined;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.addEventListener("click", (e) => this._click(e));
    }
    this._render();
  }
  set hass(hass) { this._hass = hass; this._render(); }
  getCardSize() { return 9; }
  getGridOptions() { return { columns: 12, min_columns: 6 }; }
  disconnectedCallback() { this._askOff(); this._waitOff(); }

  _state(key) { return this._c[key] ? this._hass.states[this._c[key]] : undefined; }
  _val(key) { return this._state(key)?.state; }
  _num(key) { return this._pending[key] ?? number(this._val(key)); }
  _$(id) { return this.shadowRoot.getElementById(id); }
  _t(key, t) { return (TEXT[this._lang][key] ?? TEXT.en[key]).replace("{t}", t); }

  _isFahrenheit() { return String(this._state("temperature")?.attributes?.unit_of_measurement ?? "").includes("F"); }
  _celsius(t) { return this._f ? (t - 32) / 1.8 : t; }
  _status() { const s = this._val("status"); return MISSING.includes(s) ? undefined : list(s)[0]; }
  // The status sensor decides when there is one: some kettles leave their switch on after boiling
  _hot() { return this._c.status ? this._heating.includes(this._status()) : this._val("switch") === "on"; }
  _limits(key, min, max) {
    const a = this._state(key)?.attributes ?? {};
    return [Number(a.min ?? min), Number(a.max ?? max), Number(a.step ?? 1) || 1];
  }
  _targetLimits() { return this._f ? this._limits("target", 104, 212) : this._limits("target", 40, 100); }
  _goal() { return this._target ?? this._num("target"); }
  _canStart() { return !!(this._c.switch || this._c.start_action); }

  _presets() {
    const [min, max] = this._targetLimits();
    const p = this._c.presets ?? (this._f ? [[160, "green"], [175, "white"], [195, "coffee"], [max, "boil"]] : [[70, "green"], [80, "white"], [90, "coffee"], [max, "boil"]])
      .map(([temperature, k]) => ({ temperature, name: this._t(k) }));
    return p.map((x) => ({ ...x, temperature: Number(x.temperature) })).filter((x) => x.temperature >= min && x.temperature <= max);
  }

  _build() {
    const c = this._c, t = (k) => esc(this._t(k)), presets = this._canStart() && (c.target || c.start_action) ? this._presets() : [];
    const stepper = (id, label) => `<div class="tile step"><small>${label}</small><div class="row">
      <button class="round" data-step="${id}" data-dir="-1" aria-label="${label}: ${t("less")}">${svg("minus")}</button><b id="${id}"></b>
      <button class="round" data-step="${id}" data-dir="1" aria-label="${label}: ${t("more")}">${svg("plus")}</button></div></div>`;
    const toggles = [["keep_warm", "keep"], ["do_not_disturb", "quiet"]].filter(([k]) => c[k]);
    const steps = [["keep_warm_temperature", "temperature"], ["keep_warm_time", "duration"]].filter(([k]) => c[k]);
    const round = (dir, icon, label) => (c.target ? `<button class="round" data-step="target" data-dir="${dir}" aria-label="${t("temperature")}: ${label}">${svg(icon)}</button>` : "");
    this.shadowRoot.innerHTML = `<style>${STYLE}</style><ha-card class="${c.background === false ? "bare" : ""}"><div class="wrap">
      ${c.name ? `<div class="title">${esc(c.name)}</div>` : ""}
      <button class="dial" id="dial" aria-label="${t("details")}"><span class="core"></span>
        <svg viewBox="0 0 216 216"><g class="ring" transform="rotate(135 108 108)">
          <circle class="track" cx="108" cy="108" r="100" stroke-dasharray="${LEN} 999"/>
          <circle class="arc" id="arc" cx="108" cy="108" r="100" stroke-dasharray="0 999"/></g></svg>${kettle(c)}
        <span class="state" id="state"></span></button>
      ${presets.length ? `<div class="grid presets" style="--n:${Math.min(4, presets.length)}">${presets.map((p) =>
        `<button class="tile preset" data-preset="${p.temperature}" style="--p:${tempColor(this._celsius(p.temperature))}"><b>${p.temperature}°</b><small>${esc(p.name ?? "")}</small></button>`).join("")}</div>` : ""}
      ${this._canStart() ? `<div class="go">${round(-1, "minus", t("less"))}<button class="main" id="main"></button>${round(1, "plus", t("more"))}</div>` : ""}
      ${toggles.length ? `<div class="grid">${toggles.map(([k, l]) => `<button class="tile toggle" data-toggle="${k}">${svg(k)}${t(l)}</button>`).join("")}</div>` : ""}
      ${steps.length ? `<div class="grid" id="warm">${steps.map(([k, l]) => stepper(k, t(l))).join("")}</div>` : ""}
    </div></ha-card>`;
    this._shown = undefined;
  }

  _render() {
    if (!this._hass || !this._c) return;
    const lang = String(this._hass.locale?.language ?? this._hass.language ?? "en").split("-")[0];
    this._lang = TEXT[lang] ? lang : "en";
    this._f = this._isFahrenheit();
    // Rebuild only when something that shapes the card changes, so animations are not restarted
    const shape = [this._lang, this._f, ...this._targetLimits()].join();
    if (shape !== this._built) { this._built = shape; this._build(); }

    for (const k of Object.keys(this._pending)) if (number(this._val(k)) === this._pending[k]) delete this._pending[k];
    const t = number(this._val("temperature")), ok = Number.isFinite(t), celsius = this._celsius(t);
    const st = this._status(), lifted = this._val("lifted") === "on", hot = ok && !lifted && this._hot(), goal = this._goal(), heatingTo = number(this._val("target"));
    const boiling = hot && this._boiling.includes(st);
    if (this._wait?.on === hot) this._waitOff();
    const wrap = this.shadowRoot.querySelector(".wrap");
    for (const [k, on] of Object.entries({ hot, boil: boiling, off: !ok, cold: !(celsius >= 40), lift: lifted, waiting: !!this._wait, same: !!this._c.same_colors, long: ok && Math.round(t) > 99 })) wrap.classList.toggle(k, on);
    wrap.style.setProperty("--c", hot && !this._c.same_colors ? "#ff5722" : tempColor(celsius));
    this._$("arc").setAttribute("stroke-dasharray", `${ok ? (LEN * clamp(celsius, 1, 100)) / 100 : 0} 999`);
    this._$("temp").textContent = ok && !lifted ? Math.round(t) : "–"; // a lifted kettle reports nothing useful, often 0
    const disp = this._$("disp");
    if (disp) { // like a real display: lit while active or while the water is still warm
      const shown = ok && !lifted && t >= 0 && (celsius >= 45 || hot) ? Math.round(t) : "";
      if (shown !== this._shown) { this._shown = shown; disp.innerHTML = shown === "" ? "" : digits(shown); }
    }
    const state = !ok ? "offline" : lifted ? "lifted" : boiling ? "boiling" : hot ? (Number.isFinite(heatingTo) ? "heating_to" : "heating") : st ?? "idle";
    this._$("state").textContent = TEXT.en[state] ? this._t(state, `${heatingTo}°`) : this._hass.formatEntityState?.(this._state("status")) ?? this._val("status");
    this.shadowRoot.querySelectorAll("[data-preset]").forEach((b) => b.classList.toggle("on", Number(b.dataset.preset) === (hot ? heatingTo : goal)));
    const main = this._$("main");
    if (main) {
      const ask = !!this._ask && !hot;
      main.classList.toggle("ask", ask);
      main.classList.toggle("fail", !!this._failed);
      main.setAttribute("aria-busy", !!this._wait);
      main.textContent = this._wait ? this._t(this._wait.on ? "starting" : "stopping") : this._failed ? this._t("failed") : hot ? this._t("stop") : ask ? this._t("confirm") : !Number.isFinite(goal) ? this._t("start")
        : this._celsius(goal) >= 99 ? this._t("boil") : this._t("heat_to", `${goal}°`);
    }
    this.shadowRoot.querySelectorAll("[data-toggle]").forEach((b) => {
      const on = this._val(b.dataset.toggle) === "on";
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on);
    });
    const warm = this._$("warm");
    if (warm) {
      warm.hidden = !!this._c.keep_warm && this._val("keep_warm") !== "on";
      const show = (id, text) => { const e = this._$(id); if (e) e.textContent = text; };
      show("keep_warm_temperature", `${this._num("keep_warm_temperature")}°`);
      show("keep_warm_time", this._duration(this._num("keep_warm_time")));
    }
  }

  _timeInHours() { return /^h/i.test(this._state("keep_warm_time")?.attributes?.unit_of_measurement ?? ""); }
  _duration(v) {
    if (!Number.isFinite(v)) return "–";
    if (this._timeInHours()) return `${v} h`;
    return v < 60 ? `${v} min` : v % 60 ? `${Math.floor(v / 60)} h ${v % 60}` : `${v / 60} h`;
  }

  _askOff() { clearTimeout(this._askTimer); this._ask = false; }
  _call(entity, action, data = {}) {
    const [domain] = entity.split(".");
    return this._hass.callService(domain, action, { entity_id: entity, ...data });
  }
  // After a command: show that it was sent until the kettle reports the new state, asking it again a few times
  _expect(on) {
    this._waitOff();
    this._wait = { on };
    this._waitTimers = [on ? 3500 : 2500, 7000, 13000, 20000].map((ms) => setTimeout(() => this._refresh(), ms));
    this._waitTimers.push(setTimeout(() => this._noAnswer(), 23000));
  }
  _waitOff() {
    (this._waitTimers ?? []).forEach(clearTimeout);
    if (this._wait?.on) this._target = undefined;
    this._wait = undefined;
    this._failed = false;
  }
  _noAnswer() {
    // Water that is already hot enough never starts heating, and that is not a failure
    const fine = this._wait?.on && (this._val("switch") === "on" || number(this._val("temperature")) >= this._goal());
    this._waitOff();
    this._failed = !fine;
    this._waitTimers = [setTimeout(() => { this._failed = false; this._render(); }, 6000)];
    this._render();
  }
  // Read the kettle again now instead of waiting for the integration's next poll
  _refresh() {
    const entity_id = ["status", "switch", "temperature"].map((k) => this._c[k]).filter(Boolean);
    this._hass.callService("homeassistant", "update_entity", { entity_id });
  }
  _custom(action, temperature) {
    const fill = (v) => (v === "{temperature}" ? temperature : Array.isArray(v) ? v.map(fill)
      : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)])) : v);
    const [domain, service] = String(action.action).split(".");
    return this._hass.callService(domain, service, fill(action.data ?? {}), action.target);
  }

  async _start() {
    const goal = this._goal();
    this._askOff();
    this._expect(true);
    this._target = Number.isFinite(goal) ? goal : undefined; // keep showing it until the kettle answers
    if (this._c.start_action) await this._custom(this._c.start_action, goal);
    else {
      if (this._c.target && Number.isFinite(goal)) {
        await this._call(this._c.target, "set_value", { value: goal });
        await new Promise((r) => setTimeout(r, 1000)); // some kettles ignore a start sent together with the new target
      }
      await this._call(this._c.switch, "turn_on");
    }
  }
  async _stop() {
    this._expect(false);
    if (this._c.stop_action) await this._custom(this._c.stop_action, this._goal());
    else if (this._c.switch) await this._call(this._c.switch, "turn_off");
  }

  _click(e) {
    const b = e.target.closest("button");
    if (!b || !this._hass) return;
    const d = b.dataset;
    if (b.id === "dial") {
      this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: this._c.temperature } }));
      return;
    }
    if (b.id === "main") {
      const failed = () => this._noAnswer();
      if (this._wait) return;
      if (this._failed) this._waitOff();
      if (this._hot()) this._stop().catch(failed);
      else if (this._ask || !this._c.confirm) this._start().catch(failed);
      else {
        this._ask = true;
        this._askTimer = setTimeout(() => { this._ask = false; this._render(); }, 5000);
      }
    } else if (d.preset) {
      if (this._hot() || this._wait) return;
      this._askOff();
      this._target = Number(d.preset);
    } else if (d.toggle) this._call(this._c[d.toggle], "toggle");
    else if (d.step === "target") {
      this._askOff();
      const [min, max, step] = this._targetLimits();
      this._target = clamp((Number.isFinite(this._goal()) ? this._goal() : max) + step * Number(d.dir), min, max);
    } else if (d.step) this._stepTo(d.step, Number(d.dir));
    this._render();
  }
  _stepTo(key, dir) {
    const time = key === "keep_warm_time";
    let [min, max, own] = time ? this._limits(key, 60, 1440) : this._f ? this._limits(key, 104, 212) : this._limits(key, 40, 90);
    if (!time) { // some kettles report a wider range than they accept
      min = Number(this._c.keep_warm_min ?? Math.max(min, this._f ? 104 : 40));
      max = Number(this._c.keep_warm_max ?? max);
    }
    const step = Math.max(own, time ? (this._timeInHours() ? 1 : max <= 120 ? 10 : 60) : 5);
    const now = this._num(key);
    this._pending[key] = clamp((Number.isFinite(now) ? now : min) + step * dir, min, max);
    this._timers = this._timers ?? {};
    clearTimeout(this._timers[key]);
    this._timers[key] = setTimeout(() => {
      if (key in this._pending) this._call(this._c[key], "set_value", { value: this._pending[key] });
    }, 700);
  }

  static getConfigForm() {
    const entity = (name, domain, extra = {}) => ({ name, selector: { entity: { filter: { domain, ...extra } } } });
    const LABEL = {
      temperature: "Current temperature", status: "Status sensor", switch: "On/off switch", target: "Target temperature", lifted: "Lifted off the base",
      keep_warm: "Keep warm", keep_warm_temperature: "Keep-warm temperature", keep_warm_time: "Keep-warm time", do_not_disturb: "Do not disturb",
      name: "Title", model: "Look", image: "Your own picture", mask: "Colour mask", number_x: "Number: from the left (%)", number_y: "Number: from the top (%)", dark: "It is a dark kettle",
      confirm: "Ask about water before heating", background: "Card background", same_colors: "Same colours when heating and cooling", more: "More controls", look: "Your own picture",
    };
    const HELP = {
      status: "Says when the kettle is heating. Without it, the switch is used.",
      same_colors: "Off: the kettle is always red while it heats. On: it shows the colour of the temperature.",
      image: "Replaces the look. Square, transparent PNG or WebP, e.g. /local/kettle.png",
      mask: "Same size as the picture, opaque only where the colour and bubbles should appear.",
    };
    return {
      schema: [
        { name: "temperature", required: true, selector: { entity: { filter: { domain: "sensor", device_class: "temperature" } } } },
        entity("status", ["sensor"]), entity("switch", ["switch", "input_boolean"]), entity("target", ["number", "input_number"]),
        { name: "model", selector: { select: { mode: "dropdown", options: [{ value: "dial", label: "Plain dial" },
          ...Object.entries(MODELS).map(([value, m]) => ({ value, label: m.name }))] } } },
        { type: "expandable", name: "more", flatten: true, schema: [
          entity("lifted", ["binary_sensor"]), entity("keep_warm", ["switch", "input_boolean"]), entity("keep_warm_temperature", ["number", "input_number"]),
          entity("keep_warm_time", ["number", "input_number"]), entity("do_not_disturb", ["switch", "input_boolean"]),
          { name: "name", selector: { text: {} } }, { name: "same_colors", default: false, selector: { boolean: {} } }, { name: "confirm", default: true, selector: { boolean: {} } }, { name: "background", default: true, selector: { boolean: {} } }] },
        { type: "expandable", name: "look", flatten: true, schema: [
          { name: "image", selector: { text: {} } }, { name: "mask", selector: { text: {} } }, { name: "dark", selector: { boolean: {} } },
          { type: "grid", name: "", flatten: true, schema: ["number_x", "number_y"].map((name) => ({ name, default: 50, selector: { number: { min: 0, max: 100, mode: "box" } } })) }] },
      ],
      computeLabel: (s) => LABEL[s.name] ?? s.name,
      computeHelper: (s) => HELP[s.name],
    };
  }

  // Suggest the first kettle found, with the other entities of the same device when their names match
  static getStubConfig(hass) {
    const all = hass?.states ?? {};
    const isKettle = (s) => /kettle|chaleira|wasserkocher|bouilloire|hervidor/i.test(`${s.entity_id} ${s.attributes.friendly_name ?? ""}`);
    const sensors = Object.values(all).filter((s) => s.entity_id.startsWith("sensor.") && s.attributes.device_class === "temperature");
    const found = sensors.find((s) => isKettle(s) && !/target|keep|warm/.test(s.entity_id)) ?? sensors.find(isKettle);
    if (!found) return { temperature: sensors[0]?.entity_id ?? "sensor.kettle_temperature", model: "classic" };
    const prefix = found.entity_id.slice(7).replace(/_?(current_)?(water_)?temperature$/, "");
    const pick = (domain, ...names) => names.map((n) => `${domain}.${prefix}${n && "_"}${n}`).find((id) => id in all);
    const config = {
      temperature: found.entity_id, status: pick("sensor", "status", "state"), switch: pick("switch", "switch_status", "power", ""),
      target: pick("number", "target_temperature"), lifted: pick("binary_sensor", "kettle_lifting", "lifted"),
      keep_warm: pick("switch", "auto_keep_warm", "keep_warm"), keep_warm_temperature: pick("number", "keep_warm_temperature"),
      keep_warm_time: pick("number", "keep_warm_time"), do_not_disturb: pick("switch", "no_disturb", "do_not_disturb"),
      model: /xiaomi/i.test(found.attributes.friendly_name ?? "") ? "xiaomi-2-pro" : "classic",
    };
    if (config.model === "xiaomi-2-pro" && config.keep_warm_temperature) config.keep_warm_max = 90;
    return Object.fromEntries(Object.entries(config).filter(([, v]) => v));
  }
}

if (!customElements.get("jz-kettle-card")) {
  JzKettleCard.models = MODELS; // the kettle maker adds its preview here
  customElements.define("jz-kettle-card", JzKettleCard);
  window.customCards = window.customCards || [];
  window.customCards.push({ type: "jz-kettle-card", name: "Kettle card", preview: true,
    description: "Shows and controls a smart kettle", documentationURL: "https://github.com/joazito/jz-kettle-card" });
  console.info(`jz-kettle-card ${VERSION}`);
}
})();

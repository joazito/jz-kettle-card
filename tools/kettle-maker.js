// Kettle maker: turns any picture of a kettle into a look for the card. Everything happens in this browser.
(() => {
const W = 720, H = 800, PAD = 14; // every look is a 720x800 picture

document.head.insertAdjacentHTML("beforeend", `<style>
:root{color-scheme:dark}*{box-sizing:border-box}
body{margin:0;background:#111;color:#e6e6e6;font:15px/1.5 Roboto,"Segoe UI",system-ui,sans-serif}
main{max-width:1180px;margin:0 auto;padding:24px 16px 64px;display:grid;gap:32px;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
header,.wide{grid-column:1/-1}h1{font-size:26px;font-weight:500;margin:0 0 4px}h2{font-size:18px;font-weight:500;margin:0 0 8px}
p{margin:0 0 12px;color:#a8a8a8;max-width:70ch}a{color:#ffa25c}
.drops{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.drop{display:block;border:1.5px dashed #555;border-radius:14px;padding:16px;cursor:pointer}
.drop:hover,.drop.over,.drop:focus-within{border-color:#ff6d00}.drop.has{border-style:solid;border-color:#7cb342}
.drop b{display:block;font-weight:500}.drop span{color:#a8a8a8;font-size:13px}.drop input{position:absolute;opacity:0;width:1px;height:1px}
.bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
button{font:inherit;color:inherit;background:#2a2a2a;border:1.5px solid transparent;border-radius:12px;padding:8px 14px;cursor:pointer}
button[aria-pressed=true]{border-color:#ff6d00;background:#4a2a12}button.go{background:#e65100;color:#fff}button:disabled{opacity:.4;cursor:default}
button:focus-visible,input:focus-visible{outline:2px solid #fff;outline-offset:2px}
#edit{width:100%;max-width:480px;display:block;border-radius:14px;touch-action:none;cursor:crosshair;
  background:repeating-conic-gradient(#8a8a8a 0 25%,#767676 0 50%) 0 0/24px 24px}
.cards{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(312px,1fr));zoom:.85}
.cards>div{border-radius:14px;background:#1c1c1c;overflow:hidden}.cards>.light{background:#fff;--primary-text-color:#212121;--secondary-text-color:#727272}
.note{color:#ffcc80}.note:empty{display:none}
label.row{display:flex;gap:8px;align-items:center;margin:8px 0}
input[type=text]{font:inherit;color:inherit;background:#2a2a2a;border:1px solid #555;border-radius:10px;padding:8px 12px;width:100%;max-width:340px}
pre{background:#1c1c1c;border-radius:12px;padding:12px;overflow:auto;font-size:13px}
.ends{display:grid;gap:32px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
[hidden]{display:none!important}@media(max-width:820px){main{grid-template-columns:minmax(0,1fr)}}
</style>`);
document.body.insertAdjacentHTML("beforeend", `<main>
<header><h1>Kettle maker</h1><p>Turn a picture of your kettle into a look for the Kettle card. PNG, WebP, SVG and any other picture your browser can open will do. Your pictures stay on this device.</p></header>
<section class="wide"><h2>1. Choose your pictures</h2><div class="drops">
${[["kettle", "Kettle on its base", "Needed. The background must be transparent."], ["base", "Only the base", "Optional. Shown while the kettle is lifted. Same size and same spot as the first picture."],
  ["mask", "Colour area", "Optional. A picture that is transparent except where the colour goes. You can also paint it below."]].map(([id, t, d]) =>
  `<label class="drop" data-pic="${id}"><b>${t}</b><span>${d}</span><input type="file" accept="image/*,.svg"></label>`).join("")}</div>
<p class="note" id="note" role="status" style="margin-top:12px"></p></section>
<section class="work" hidden><h2>2. Paint what should change colour</h2>
<div class="bar" id="tools">${[["fill", "Fill"], ["paint", "Paint"], ["erase", "Erase"], ["number", "Place number"], ["spout", "Place steam"]].map(([id, t]) => `<button data-tool="${id}">${t}</button>`).join("")}</div>
<div class="bar"><label class="row" style="margin:0"><span id="sizeName"></span><input type="range" id="size" min="4" max="120" value="40"></label><button id="undo" title="Ctrl+Z">Undo</button><button id="redo" title="Ctrl+Y or Ctrl+Shift+Z">Redo</button><button id="clear">Clear</button></div>
<p id="hint"></p><canvas id="edit" width="${W}" height="${H}" aria-label="Kettle editor"></canvas></section>
<section class="work" hidden><h2>3. See it work</h2><label class="row"><input type="checkbox" id="dark"> It is a black or dark kettle</label><div class="cards" id="cards"></div></section>
<section class="work wide ends" hidden>
<div><h2>4. Use it yourself</h2><p>Unzip the download into <code>/config/www/</code> in Home Assistant and add these lines to the card.</p><button class="go" id="mine">Download for my card</button><pre id="yaml"></pre></div>
<div><h2>Or share it with everyone</h2><p>The download holds a finished look for the card's collection.</p>
<label>Kettle name<br><input type="text" id="name" maxlength="40" placeholder="Brand and model, or a style"></label>
<label class="row"><input type="checkbox" id="rights"> I made these pictures myself, or they are free to reuse, and they show no logo</label>
<button class="go" id="share" disabled>Download to share</button>
<p style="margin-top:12px">Then attach it to a <a id="issue" href="https://github.com/joazito/jz-kettle-card/issues/new" target="_blank" rel="noopener">new issue on GitHub</a>.</p></div>
</section></main>`);

const $ = (s) => document.querySelector(s), canvas = (w = W, h = H) => Object.assign(document.createElement("canvas"), { width: w, height: h });
const ctx2 = (c) => c.getContext("2d", { willReadFrequently: true });
const HINT = { fill: "Tap the body of the kettle. Similar colours next to it are filled too; the slider sets how far it reaches.",
  paint: "Paint over the body. Paint outside the kettle is ignored.", erase: "Rub out what should keep its own colour, such as the handle or the lid.",
  number: "Tap where the middle of the temperature should be.", spout: "Tap the tip of the spout, where steam comes out." };
const S = { pics: {}, tool: "fill", sizes: { fill: 40, paint: 40, erase: 40 }, undo: [], redo: [], moved: {}, given: [], dark: false };
const mask = canvas(), shown = {};

// ---- Reading pictures ----
async function decode(blob) {
  const url = URL.createObjectURL(blob);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const w = img.naturalWidth || 800, h = img.naturalHeight || 800, vector = /svg/.test(blob.type);
    const k = vector ? 1600 / Math.max(w, h) : Math.min(1, 1600 / Math.max(w, h));
    const c = canvas(Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k)));
    ctx2(c).drawImage(img, 0, 0, c.width, c.height);
    return c;
  } finally { URL.revokeObjectURL(url); }
}
// The part of a picture that isn't transparent: its box and the outermost points of every row
function extent(c, from = 0) {
  const { width: w, height: h } = c, d = ctx2(c).getImageData(0, 0, w, h).data, points = [];
  let x0 = w, x1 = -1, y0 = h, y1 = -1;
  for (let y = from; y < h; y++) {
    let a = -1, b = -1;
    for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 40) { if (a < 0) a = x; b = x; }
    if (a < 0) continue;
    points.push([a, y], [b, y]); x0 = Math.min(x0, a); x1 = Math.max(x1, b); y0 = Math.min(y0, y); y1 = y;
  }
  return x1 < 0 ? undefined : { x0, y0, x1, y1, points };
}
function circle(points) { // smallest circle around the points
  const p = points.map((q) => [q, Math.random()]).sort((a, b) => a[1] - b[1]).map((q) => q[0]);
  const out = (c, q) => Math.hypot(q[0] - c[0], q[1] - c[1]) > c[2] + 1e-6;
  const two = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(a[0] - b[0], a[1] - b[1]) / 2];
  const three = (a, b, c) => {
    const [bx, by, cx, cy] = [b[0] - a[0], b[1] - a[1], c[0] - a[0], c[1] - a[1]], d = 2 * (bx * cy - by * cx);
    if (!d) return two(a, Math.hypot(bx, by) > Math.hypot(cx, cy) ? b : c);
    const x = (cy * (bx * bx + by * by) - by * (cx * cx + cy * cy)) / d, y = (bx * (cx * cx + cy * cy) - cx * (bx * bx + by * by)) / d;
    return [a[0] + x, a[1] + y, Math.hypot(x, y)];
  };
  let c = [...p[0], 0];
  for (let i = 1; i < p.length; i++) if (out(c, p[i])) { c = [...p[i], 0];
    for (let j = 0; j < i; j++) if (out(c, p[j])) { c = two(p[i], p[j]);
      for (let k = 0; k < j; k++) if (out(c, p[k])) c = three(p[i], p[j], p[k]); } }
  return c;
}

// Scales the pictures into the 720x800 frame, all by the same amount so they stay aligned
function place() {
  const { kettle, base } = S.pics, boxes = [kettle, base].filter(Boolean).map((c) => ({ ...extent(c), k: kettle.width / c.width }));
  const x0 = Math.min(...boxes.map((b) => b.x0 * b.k)), y0 = Math.min(...boxes.map((b) => b.y0 * b.k));
  const x1 = Math.max(...boxes.map((b) => (b.x1 + 1) * b.k)), y1 = Math.max(...boxes.map((b) => (b.y1 + 1) * b.k));
  const s = Math.min((W - 2 * PAD) / (x1 - x0), (H - 2 * PAD) / (y1 - y0)), dx = (W - (x1 - x0) * s) / 2 - x0 * s, dy = (H - (y1 - y0) * s) / 2 - y0 * s;
  const put = (c, on = canvas()) => { const g = ctx2(on); g.clearRect(0, 0, W, H); g.imageSmoothingQuality = "high"; g.drawImage(c, dx, dy, kettle.width * s, kettle.height * s); return on; };
  shown.kettle = put(kettle);
  shown.base = base && put(base);
  if (S.pics.mask) put(S.pics.mask, mask);
  const all = extent(shown.kettle), low = extent(shown.base ?? shown.kettle, shown.base ? 0 : Math.round(all.y1 - (all.y1 - all.y0) * .12));
  const top = all.points.filter((p) => p[1] < all.y0 + (all.y1 - all.y0) / 4), tip = top.reduce((a, b) => (b[0] < a[0] ? b : a));
  shown.info = { circle: circle([...all.points, ...(shown.base ? extent(shown.base).points : [])]).map((v) => Math.round(v * 10) / 10), base_box: [low.x0, low.x1, low.y1], spout: tip };
}

async function setPicture(which, blob) {
  let c;
  try { c = await decode(blob); } catch { return note("This browser can't open that picture. Try a PNG, WebP or SVG."); }
  if (!extent(c)) return note("That picture is empty.");
  const { width: w, height: h } = c, near = (a, b) => Math.abs(a - b) < .01;
  if (which !== "kettle") {
    if (!S.pics.kettle) return note("Choose the picture of the kettle first.");
    if (!near(w / h, S.pics.kettle.width / S.pics.kettle.height)) return note("That picture has a different shape from the kettle's. Save both with the same width and height, so they line up.");
  }
  const edge = [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]].filter(([x, y]) => ctx2(c).getImageData(x, y, 1, 1).data[3] > 200).length;
  note(edge > 2 ? "The background of that picture isn't transparent, so all of it counts as kettle. Remove the background first: most phones can do it when you hold a finger on the object in a photo." : "");
  if (S.pics.kettle) keep();
  if (which === "kettle") { S.pics = {}; S.moved = {}; S.given = []; ctx2(mask).clearRect(0, 0, W, H); }
  S.pics[which] = c;
  S.given = [...S.given, which];
  place();
  if (which === "mask") delete S.pics.mask; // from here on it is ordinary paint
  document.querySelectorAll(".work").forEach((e) => (e.hidden = false));
  update();
}
const note = (t) => { $("#note").textContent = t; };

// ---- Undo: every action calls keep() before it changes anything ----
const snapshot = () => ({ mask: ctx2(mask).getImageData(0, 0, W, H), pics: { ...S.pics }, moved: { ...S.moved }, given: S.given, dark: S.dark });
function keep() { S.undo.push(snapshot()); S.redo = []; if (S.undo.length > 25) S.undo.shift(); }
function travel(from, to) {
  if (last || !from.length) return; // not in the middle of a stroke
  to.push(snapshot());
  const { mask: m, ...rest } = from.pop();
  Object.assign(S, rest);
  ctx2(mask).putImageData(m, 0, 0);
  $("#dark").checked = S.dark;
  note("");
  place();
  update();
}
const undo = () => travel(S.undo, S.redo), redo = () => travel(S.redo, S.undo);

// ---- Painting ----
function fill([px, py]) {
  const d = ctx2(shown.kettle).getImageData(0, 0, W, H).data, start = Math.round(py) * W + Math.round(px), [r, g, b, a] = d.slice(start * 4, start * 4 + 4);
  if (!(a > 40)) return;
  const reach = (S.sizes.fill * 1.6) ** 2, seen = new Uint8Array(W * H), stack = [start], found = canvas(), out = ctx2(found).createImageData(W, H);
  seen[start] = 1;
  while (stack.length) {
    const i = stack.pop(), x = i % W;
    out.data[i * 4 + 3] = 255;
    for (const j of [x && i - 1, x < W - 1 && i + 1, i - W, i + W]) {
      if (!(j > 0 && j < W * H) || seen[j]) continue;
      seen[j] = 1;
      const q = j * 4;
      if (d[q + 3] > 40 && (d[q] - r) ** 2 + (d[q + 1] - g) ** 2 + (d[q + 2] - b) ** 2 < reach) stack.push(j);
    }
  }
  ctx2(found).putImageData(out, 0, 0);
  const m = ctx2(mask);
  for (const [x, y] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) m.drawImage(found, x, y); // close the hairline at the edges
}
function stroke(from, to) {
  const m = ctx2(mask);
  m.save();
  m.globalCompositeOperation = S.tool === "erase" ? "destination-out" : "source-over";
  m.lineWidth = S.sizes[S.tool]; m.lineCap = "round";
  m.beginPath(); m.moveTo(...from); m.lineTo(to[0] + .01, to[1]); m.stroke();
  m.restore();
}
let last;
const edit = $("#edit"), at = (e) => { const r = edit.getBoundingClientRect(); return [((e.clientX - r.left) * W) / r.width, ((e.clientY - r.top) * H) / r.height]; };
function down(p) {
  keep();
  if (S.tool === "fill") fill(p); else if (S.tool in S.sizes) stroke(p, p); else S.moved[S.tool] = p.map(Math.round);
  update();
}
edit.addEventListener("pointerdown", (e) => { if (!shown.kettle || e.button) return; edit.setPointerCapture(e.pointerId); last = at(e); down(last); });
edit.addEventListener("pointermove", (e) => {
  if (!last || S.tool === "fill") return;
  const p = at(e);
  if (S.tool in S.sizes) stroke(last, p); else S.moved[S.tool] = p.map(Math.round);
  last = p; update();
});
for (const n of ["pointerup", "pointercancel"]) edit.addEventListener(n, () => { last = undefined; });

// ---- Result ----
// Paint counts only where there is kettle
function area() {
  const c = canvas(), g = ctx2(c);
  g.drawImage(mask, 0, 0); g.globalCompositeOperation = "destination-in"; g.drawImage(shown.kettle, 0, 0);
  return c;
}
function look() {
  const m = area(), b = extent(m), all = extent(shown.kettle), box = b ?? all;
  return { mask: m, painted: !!b, info: { name: $("#name").value.trim() || "My kettle", picture: true, ...(S.dark && { dark: true }), circle: shown.info.circle, body: [box.x0, box.y0, box.x1, box.y1],
    base_box: shown.info.base_box, number: S.moved.number ?? [Math.round((box.x0 + box.x1) / 2), Math.round((box.y0 + box.y1) / 2)], spout: S.moved.spout ?? shown.info.spout } };
}
function draw() {
  const g = ctx2(edit), l = look(), tint = canvas(), t = ctx2(tint);
  t.drawImage(l.mask, 0, 0); t.globalCompositeOperation = "source-in"; t.fillStyle = "#ff2d95"; t.fillRect(0, 0, W, H);
  g.clearRect(0, 0, W, H); g.drawImage(shown.kettle, 0, 0);
  g.globalAlpha = .5; g.drawImage(tint, 0, 0); g.globalAlpha = 1;
  for (const [p, label] of [[l.info.number, "88°"], [l.info.spout, "steam"]]) {
    g.font = `500 ${label === "steam" ? 26 : 64}px Roboto,"Segoe UI",sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
    g.lineWidth = 6; g.strokeStyle = "#000"; g.fillStyle = "#fff"; const x = Math.min(W - 44, Math.max(44, p[0])); g.strokeText(label, x, p[1]); g.fillText(label, x, p[1]);
  }
}
const ids = { temperature: "sensor.kettle_temperature", status: "sensor.kettle_status", lifted: "binary_sensor.kettle_lifted" };
const hass = (t, st, up) => ({ language: "en", callService: async () => {}, states: Object.fromEntries(Object.entries({ [ids.temperature]: t, [ids.status]: st, [ids.lifted]: up ? "on" : "off" })
  .map(([k, v]) => [k, { entity_id: k, state: String(v), attributes: k === ids.temperature ? { unit_of_measurement: "°C" } : {} }])) });
const STATES = [[54, "idle"], [99, "boiling"], [82, "keep_warm", 0, 1], [0, "idle", 1]];
const cards = STATES.map(([, , , light]) => { const w = document.createElement("div"), c = document.createElement("jz-kettle-card"); w.className = light ? "light" : ""; w.append(c); $("#cards").append(w); return c; });
function preview() {
  const l = look(), url = (c) => c && c.toDataURL("image/webp", .85);
  customElements.get("jz-kettle-card").models.preview = { ...l.info, jug: url(shown.kettle), mask: url(l.mask), base: url(shown.base) };
  cards.forEach((c, i) => { c.setConfig({ ...ids, model: "preview" }); c.hass = hass(...STATES[i]); });
  $("#yaml").textContent = yaml(l);
}
const square = ([x, y]) => [Math.round(((x + (H - W) / 2) / H) * 100), Math.round((y / H) * 100)]; // your own picture is shown in a square
function yaml(l) {
  const [x, y] = square(l.info.number);
  return ["image: /local/kettle.webp", ...(l.painted ? ["mask: /local/kettle-mask.webp"] : []), ...(S.dark ? ["dark: true"] : []), `number_x: ${x}`, `number_y: ${y}`].join("\n").replaceAll(".webp", ext);
}
let timer;
function update() {
  if (!shown.kettle) return;
  draw();
  $("#undo").disabled = !S.undo.length;
  $("#redo").disabled = !S.redo.length;
  document.querySelectorAll(".drop").forEach((d) => d.classList.toggle("has", S.given.includes(d.dataset.pic)));
  $("#share").disabled = !($("#name").value.trim() && $("#rights").checked && look().painted);
  clearTimeout(timer); timer = setTimeout(preview, 250);
}

// ---- Saving ----
const ext = canvas(1, 1).toDataURL("image/webp").startsWith("data:image/webp") ? ".webp" : ".png"; // Safari can't write WebP
const bytes = (c) => new Promise((ok) => c.toBlob(async (b) => ok(new Uint8Array(await b.arrayBuffer())), ext === ".webp" ? "image/webp" : "image/png", .85));
const CRC = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; });
function zip(files) { // plain ZIP without compression: pictures are compressed already
  const parts = [], dir = [];
  let at = 0, size = 0;
  for (const [name, data] of Object.entries(files)) {
    let crc = -1;
    for (const b of data) crc = CRC[(crc ^ b) & 255] ^ (crc >>> 8);
    const n = new TextEncoder().encode(name), head = (sig, more, off) => {
      const v = new DataView(new ArrayBuffer(more ? 46 : 30)), o = more ? 2 : 0;
      v.setUint32(0, sig, true); if (more) v.setUint16(4, 20, true);
      v.setUint16(4 + o, 20, true); v.setUint16(6 + o, 0x800, true); v.setUint16(12 + o, 0x21, true);
      v.setUint32(14 + o, crc ^ -1, true); v.setUint32(18 + o, data.length, true); v.setUint32(22 + o, data.length, true); v.setUint16(26 + o, n.length, true);
      if (more) v.setUint32(42, off, true);
      return new Uint8Array(v.buffer);
    };
    parts.push(head(0x04034b50), n, data); dir.push(head(0x02014b50, 1, at), n);
    at += 30 + n.length + data.length; size += 46 + n.length;
  }
  const end = new DataView(new ArrayBuffer(22)), count = Object.keys(files).length;
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, count, true); end.setUint16(10, count, true); end.setUint32(12, size, true); end.setUint32(16, at, true);
  return new Blob([...parts, ...dir, end], { type: "application/zip" });
}
const wide = (c) => { const o = canvas(H, H); ctx2(o).drawImage(c, (H - W) / 2, 0); return o; };
async function mineFiles() {
  const l = look();
  return { ["kettle" + ext]: await bytes(wide(shown.kettle)), ...(l.painted && { ["kettle-mask" + ext]: await bytes(wide(l.mask)) }) };
}
const slug = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "my-kettle";
async function shareFiles() {
  const l = look(), dir = slug(l.info.name) + "/";
  return { [dir + "model.json"]: new TextEncoder().encode(JSON.stringify(l.info, null, 1) + "\n"), [dir + "jug" + ext]: await bytes(shown.kettle), [dir + "mask" + ext]: await bytes(l.mask),
    ...(shown.base && { [dir + "base" + ext]: await bytes(shown.base) }) };
}
function download(files, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(zip(files)); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}

// ---- Controls ----
function choose(tool) {
  S.tool = tool;
  document.querySelectorAll("[data-tool]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tool === tool));
  $("#hint").textContent = HINT[tool];
  $("#size").parentElement.hidden = !(tool in S.sizes);
  $("#sizeName").textContent = tool === "fill" ? "Reach" : "Brush";
  if (tool in S.sizes) $("#size").value = S.sizes[tool];
}
$("#tools").addEventListener("click", (e) => e.target.dataset.tool && choose(e.target.dataset.tool));
$("#size").addEventListener("input", (e) => { S.sizes[S.tool] = Number(e.target.value); });
$("#undo").addEventListener("click", undo);
$("#redo").addEventListener("click", redo);
addEventListener("keydown", (e) => {
  const k = e.key.toLowerCase();
  if (!(e.ctrlKey || e.metaKey) || e.altKey || (k !== "z" && k !== "y") || e.target.matches?.("input[type=text]")) return; // the name field has its own undo
  e.preventDefault();
  k === "y" || e.shiftKey ? redo() : undo();
});
$("#clear").addEventListener("click", () => { keep(); ctx2(mask).clearRect(0, 0, W, H); update(); });
$("#dark").addEventListener("change", (e) => { keep(); S.dark = e.target.checked; update(); });
for (const id of ["#name", "#rights"]) $(id).addEventListener("input", update);
$("#mine").addEventListener("click", async () => download(await mineFiles(), "kettle.zip"));
$("#share").addEventListener("click", async () => download(await shareFiles(), slug($("#name").value) + ".zip"));
document.querySelectorAll(".drop").forEach((d) => {
  const take = (f) => f && setPicture(d.dataset.pic, f);
  d.querySelector("input").addEventListener("change", (e) => { take(e.target.files[0]); e.target.value = ""; });
  d.addEventListener("dragover", (e) => { e.preventDefault(); d.classList.add("over"); });
  d.addEventListener("dragleave", () => d.classList.remove("over"));
  d.addEventListener("drop", (e) => { e.preventDefault(); d.classList.remove("over"); take(e.dataTransfer.files[0]); });
});
for (const n of ["dragover", "drop"]) addEventListener(n, (e) => e.preventDefault()); // a picture dropped beside a box must not replace the page
choose("fill");
window.maker = { S, setPicture, choose, down, look, mineFiles, shareFiles, zip, cards, preview }; // for the tests
})();

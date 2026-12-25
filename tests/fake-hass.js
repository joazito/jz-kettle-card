// A pretend Home Assistant with one kettle, for tests and screenshots. No network, no real devices.
window.calls = [];
window.fakeHass = (temperature, status, o = {}) => {
  const S = {}, add = (id, state, attributes = {}) => { S[id] = { entity_id: id, state: String(state), attributes }; };
  add("sensor.kettle_temperature", temperature, { unit_of_measurement: o.f ? "°F" : "°C", device_class: "temperature", friendly_name: "Kettle temperature" });
  add("sensor.kettle_status", status);
  add("switch.kettle", o.switch ?? "off");
  add("number.kettle_target_temperature", o.target ?? 99, o.f ? { min: 104, max: 212 } : { min: 40, max: 99 });
  add("binary_sensor.kettle_lifted", o.lifted ? "on" : "off");
  add("switch.kettle_keep_warm", o.warm ? "on" : "off");
  add("number.kettle_keep_warm_temperature", 45, { min: 40, max: 90 });
  add("number.kettle_keep_warm_time", 1440, { min: 60, max: 1440, unit_of_measurement: "min" });
  add("switch.kettle_do_not_disturb", "off");
  return { states: S, language: o.lang ?? "en", callService: async (...a) => { calls.push(a.filter((x) => x !== undefined)); } };
};
window.FULL = { type: "custom:jz-kettle-card", temperature: "sensor.kettle_temperature", status: "sensor.kettle_status", switch: "switch.kettle",
  target: "number.kettle_target_temperature", lifted: "binary_sensor.kettle_lifted", keep_warm: "switch.kettle_keep_warm",
  keep_warm_temperature: "number.kettle_keep_warm_temperature", keep_warm_time: "number.kettle_keep_warm_time", do_not_disturb: "switch.kettle_do_not_disturb" };
window.badge = (config, hass, light) => card(config, hass, light, document.body, "jz-kettle-badge");
window.card = (config, hass, light, into = document.body, tag = "jz-kettle-card") => {
  const c = document.createElement(tag), w = document.createElement("div");
  c.setConfig(config); c.hass = hass;
  w.className = light ? "light" : "dark"; w.append(c); into.append(w);
  return c;
};
customElements.define("ha-card", class extends HTMLElement {}); // styled by the page through ::part-less defaults below
document.head.insertAdjacentHTML("beforeend", `<style>body{margin:0;padding:16px;display:flex;flex-wrap:wrap;gap:16px;background:#111;font-family:Roboto,"Segoe UI",sans-serif}
body>div{width:352px;border-radius:14px;background:#1c1c1c;color:#e1e1e1}body>.light{background:#fff;--primary-text-color:#212121;--secondary-text-color:#727272}</style>`);

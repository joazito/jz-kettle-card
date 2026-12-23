# JZ Kettle Card

A Home Assistant dashboard card that shows and controls a smart kettle. The kettle takes on the colour of the water temperature, bubbles while it heats and steams when it boils.

![The six built-in looks](docs/models.png)

- Six built-in looks, or a picture of your own kettle
- Presets, exact target temperature, start and stop
- Asks whether there is water inside before it starts heating
- Shows when a command was sent and the kettle hasn't answered yet, and says so if no answer comes
- Optional keep-warm, do-not-disturb and "off the base" support
- Celsius and Fahrenheit, light and dark themes
- English, Portuguese, Spanish, French, German, Italian and Dutch, following your Home Assistant language (corrections are welcome)
- Visual editor, no other cards needed

It works with ordinary sensor, switch and number entities, so it doesn't depend on one brand. **So far it has only been used with a Xiaomi Smart Kettle 2 Pro.** Reports about other kettles are welcome.

## Install

**Marketplace (HACS):** open the menu, choose *Custom repositories*, add `https://github.com/joazito/jz-kettle-card` with the type *Dashboard*, then download the card and reload the page.

**By hand:** copy `dist/jz-kettle-card.js` to `/config/www/` and add `/local/jz-kettle-card.js` as a *JavaScript module* under Settings → Dashboards → Resources.

## Set up

Add the *Kettle card* to a dashboard. It looks for a kettle by name and fills in what it finds. Only `temperature` is required, and controls without an entity are left out.

```yaml
type: custom:jz-kettle-card
model: classic
temperature: sensor.kettle_temperature
status: sensor.kettle_status
switch: switch.kettle
target: number.kettle_target_temperature
```

| Option | Default | What it does |
|---|---|---|
| `temperature` | **required** | Sensor with the water temperature |
| `status` | | Sensor that says what the kettle is doing. Without it, the kettle counts as heating while `switch` is on |
| `switch` | | Turns heating on and off |
| `target` | | Number with the target temperature |
| `lifted` | | Binary sensor that is on while the kettle is off its base |
| `keep_warm` | | Switch for keep-warm |
| `keep_warm_temperature`, `keep_warm_time` | | Numbers for keep-warm, shown while it is on |
| `keep_warm_min`, `keep_warm_max` | 40 °C, the number's maximum | Limits, for kettles that report a wider range than they accept |
| `do_not_disturb` | | Switch for do-not-disturb |
| `model` | `dial` | `dial`, `classic`, `classic-black`, `gooseneck`, `gooseneck-black` or `xiaomi-2-pro` |
| `image`, `mask`, `dark`, `number_x`, `number_y` | | [Your own picture](#your-own-picture) |
| `name` | | Title above the kettle |
| `presets` | tea, coffee, boil | List of `temperature` and `name` |
| `confirm` | `true` | Ask about water before heating |
| `background` | `true` | `false` removes the card's background, for use inside a pop-up |
| `heating_states` | `heating, boiling, on` | `status` values that mean the kettle is heating |
| `boiling_states` | `boiling` | `status` values that mean it is boiling |
| `start_action`, `stop_action` | | [Your own actions](#kettles-that-need-their-own-action) |

```yaml
presets:
  - temperature: 60
    name: Baby bottle
  - temperature: 95
    name: Black tea
```

### Your own picture

Set `image` to a square picture with a transparent background, for example `/local/kettle.png` for a file in `/config/www/`.

To colour the kettle itself, add a `mask`: a picture of the same size that is opaque only where the colour and the bubbles should appear. This works best on a white or light kettle. For a black one, set `dark: true`: it then glows in the colour instead of being tinted. Without a mask, only the ring and the glow change colour.

`number_x` and `number_y` place the temperature, in percent from the top left. To change its colour, set the CSS variable `--jz-kettle-number-color`.

### Kettles that need their own action

By default the card sets `target`, waits a second and turns `switch` on. If your kettle needs something else, give it an action. `"{temperature}"` becomes the chosen temperature.

```yaml
start_action:
  action: script.boil_water
  data:
    temperature: "{temperature}"
stop_action:
  action: script.stop_kettle
```

Kettles that Home Assistant exposes as a `water_heater` or `climate` entity aren't supported directly yet.

## Safety

The card can't tell whether there is water in the kettle. It asks before heating, but it relies on your answer. Don't turn `confirm` off unless your kettle protects itself from boiling dry.

## Add a kettle model

Each look is a folder in `models/`: a Blender script (`model.py`), the rendered layers and their measurements.

1. Copy `models/classic` to a new folder and change `model.py`.
2. Preview it: `blender -b --factory-startup -P tools/render.py -- my-kettle preview`
3. Render it: the same command with `final`.
4. Set its `name` in `model.json` (and `"dark": true` for a dark one), run `python tools/build.py`, and open `tests/test.html` and `tests/gallery.html#states` in a browser.

Please leave out logos, and don't use product photos you don't have the rights to.

## Licence

[MIT](LICENSE). This is an unofficial project, not affiliated with or endorsed by Xiaomi or any other manufacturer. Product names only say which kettle a look resembles.

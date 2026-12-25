# JZ Kettle Card

A Home Assistant dashboard card that shows and controls a smart kettle. The kettle takes on the colour of the water temperature, bubbles while it heats and steams when it boils.

![The six built-in looks](docs/models.png)

- Six built-in looks, or a picture of your own kettle
- A small [badge](#badge) for the top of your dashboard, which opens the card when tapped
- [Only the kettle](#only-the-kettle), in any size, if you don't want the whole card
- Presets, exact target temperature, start and stop
- Asks whether there is water inside before it starts heating
- Shows when a command was sent and the kettle hasn't answered yet, and says so if no answer comes
- Optional keep-warm, do-not-disturb and "off the base" support
- Celsius and Fahrenheit, light and dark themes
- English, Portuguese, Spanish, French, German, Italian and Dutch, following your Home Assistant language (corrections are welcome)
- Visual editor, no other cards needed

It works with ordinary sensor, switch and number entities, so it doesn't depend on one brand. **So far it has only been used with a Xiaomi Smart Kettle 2 Pro.** Reports about other kettles are welcome.

## Install

**Home Assistant 2026.11 or newer:** go to **Settings → Marketplace → Add from link**, paste `https://github.com/joazito/jz-kettle-card` and select **Add**. The first time, it asks you to connect a GitHub account. Then open *JZ Kettle Card* in the list, install it and reload the page. Or [open it in your Home Assistant](https://my.home-assistant.io/redirect/marketplace_repository/?owner=joazito&repository=jz-kettle-card&category=plugin).

**Home Assistant 2026.10 or older, with HACS:** open HACS, select the three dots, then *Custom repositories*. Add the same link with the type *Dashboard*, then download the card and reload the page.

This is a dashboard card, not an app. If you see "is not a valid app repository", the link was added to the app store instead.

**By hand:** copy `dist/jz-kettle-card.js` to `/config/www/` and add `/local/jz-kettle-card.js` as a *JavaScript module* under Settings → Dashboards → Resources.

## Set up

Add the *Kettle card* to a dashboard. If it recognizes your kettle, it fills in everything it finds. Check the fields and choose the rest yourself. Only `temperature` is required, and controls without an entity are left out.

Kettles that only have a `water_heater` or `climate` entity, without a separate temperature sensor, don't work yet. If yours has one of those *and* separate sensors and switches, use the separate ones.

**The entity names below are only examples.** Replace each one with your own: open your kettle under Settings → Devices & services to see them.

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
| `keep_warm` | | Switch for keep-warm. The button has an outline when it is on, and is filled in while `status` says the kettle is keeping warm. Turning it on sets the keep-warm temperature to the one you are heating to, unless that is above its maximum, like boiling. Turning it off also stops a kettle that is already keeping warm |
| `keep_warm_temperature`, `keep_warm_time` | | Numbers for keep-warm, shown while it is on |
| `keep_warm_min`, `keep_warm_max` | 40 °C, the number's maximum | Limits, for kettles that report a wider range than they accept |
| `do_not_disturb` | | Switch for do-not-disturb |
| `model` | `dial` | `dial`, `classic`, `classic-black`, `gooseneck`, `gooseneck-black` or `xiaomi-2-pro` |
| `image`, `mask`, `dark`, `number_x`, `number_y` | | [Your own picture](#your-own-picture) |
| `layout` | `full` | `full`, `ring` or `picture`: [only the kettle](#only-the-kettle), with or without its ring |
| `tap_action` | | What tapping the kettle does. By default the whole card shows the temperature's details, and the smaller layouts open the whole card in a pop-up |
| `name` | | Title above the kettle |
| `presets` | tea, coffee, boil | List of `temperature` and `name` |
| `same_colors` | `false` | While heating, the kettle is always red. `true` gives it the colour of the temperature instead, the same as when it cools down |
| `confirm` | `true` | Ask about water before heating |
| `background` | `true` | `false` removes the card's background, for use inside a pop-up |
| `heating_states` | `heating`, `boiling`, `on`, `busy` and similar, plus Xiaomi's translations | `status` values that mean the kettle is heating |
| `boiling_states` | `boiling`, plus Xiaomi's translations | `status` values that mean it is boiling |
| `start_action`, `stop_action` | | [Your own actions](#kettles-that-need-their-own-action) |

```yaml
presets:
  - temperature: 60
    name: Baby bottle
  - temperature: 95
    name: Black tea
```

### Only the kettle

![The smaller layouts in different sizes](docs/layouts.png)

`layout: picture` shows only the kettle with its temperature, and `layout: ring` adds the ring and the status. They fill the space they get, so you can make them any size in the *Layout* tab of the card's editor. Tapping them opens the whole card in a pop-up, unless you set a `tap_action`. With `background: false` nothing but the kettle is left.

```yaml
type: custom:jz-kettle-card
layout: picture
background: false
model: classic
temperature: sensor.kettle_temperature
status: sensor.kettle_status
switch: switch.kettle
target: number.kettle_target_temperature
```

### Badge

![The badge while cold, cooling down and heating](docs/badge.png)

The badge shows the kettle at the top of a dashboard, and tapping it opens the full card in a pop-up. Edit the dashboard, select **Add badge** and pick *Kettle badge*. In YAML:

```yaml
badges:
  - type: custom:jz-kettle-badge
    temperature: sensor.kettle_temperature
    status: sensor.kettle_status
    switch: switch.kettle
    target: number.kettle_target_temperature
```

It takes the same options as the card, which also set up the pop-up, except `background`. `name` adds a small label. `tap_action` does something else when tapped, such as opening another page. To show the badge only while the kettle is heating, use the *Visibility* tab in its editor.

### Your own picture

Any picture your browser can show will do, such as PNG, WebP or SVG, as long as the background is transparent. Set `image` to it, for example `/local/kettle.png` for a file in `/config/www/`. The ring and the glow then change colour with the water.

To colour the kettle itself and add bubbles, use the **[kettle maker](https://joazito.github.io/jz-kettle-card/)**. It runs in your browser, and your pictures stay on your device.

1. Drop in a picture of your kettle.
2. Tap or paint the part that should change colour, and place the number.
3. See it idle, boiling and lifted, then download the files and the lines for your card.

By hand, that is a `mask`: a picture of the same size that is opaque only where the colour goes. Set `dark: true` for a black kettle, so it glows in the colour instead of being tinted. `number_x` and `number_y` place the temperature, in percent from the top left. To change its colour, set the CSS variable `--jz-kettle-number-color`.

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

### The Stop button doesn't appear

If the button goes back to *Boil* although the kettle is heating, the card doesn't recognize the kettle's status. Check that `status` is set, and look at what that sensor says while the kettle heats. If it's a word the card doesn't know, add it:

```yaml
heating_states: heating, my kettle's word
```

The Xiaomi Miot integration can translate the status itself (*Translation property value description* in its options). The card knows Xiaomi's translations, but if one is missing, turning that option off also helps.

## Safety

The card can't tell whether there is water in the kettle. It asks before heating, but it relies on your answer. Don't turn `confirm` off unless your kettle protects itself from boiling dry.

## Share your kettle

New looks for everyone are welcome. In the [kettle maker](https://joazito.github.io/jz-kettle-card/), fill in the name under *Share it with everyone*, then attach the download to a [new issue](https://github.com/joazito/jz-kettle-card/issues/new). A second picture of only the base is optional: it stays in view while the kettle is lifted.

**As a pull request:** unzip the download into `models/`, run `python tools/build.py` and check `tests/gallery.html?your-kettle#states` in a browser. A look may take up to 100 KB, because everyone downloads all of them.

**In 3D:** the built-in looks were made with Blender, which is optional. Copy `models/classic`, change `model.py`, and run `blender -b --factory-startup -P tools/render.py -- your-kettle preview`, then the same with `final`.

## Licence

[MIT](LICENSE). This is an unofficial project, not affiliated with or endorsed by Xiaomi or any other manufacturer. Product names only say which kettle a look resembles.

"""Builds dist/jz-kettle-card.js: puts the version and the models (images included) into src/jz-kettle-card.js."""
import base64, json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
models = {}
MIME = {'webp': 'webp', 'png': 'png', 'svg': 'svg+xml'}
LIMIT = 100  # KB per kettle: everyone downloads all of them
for folder in sorted(f for f in (root / 'models').iterdir() if f.is_dir()):
    info = json.loads((folder / 'model.json').read_text('utf8'))
    for layer in ('base', 'jug', 'front', 'mask'):
        for kind, mime in MIME.items():
            f = folder / f'{layer}.{kind}'
            if f.exists():
                info[layer] = f'data:image/{mime};base64,' + base64.b64encode(f.read_bytes()).decode()
                break
    missing = [k for k in ('name', 'circle', 'body', 'base_box', 'number', 'spout', 'jug', 'mask') if not info.get(k)]
    if missing:
        raise SystemExit(f"models/{folder.name}: missing {', '.join(missing)}. The kettle maker page saves all of them.")
    size = len(json.dumps(info)) / 1024
    if size > LIMIT:
        raise SystemExit(f'models/{folder.name}: {size:.0f} KB is too big, the limit is {LIMIT} KB. Save the pictures as WebP.')
    models[folder.name] = info
src = (root / 'src/jz-kettle-card.js').read_text('utf8')
assert src.count('/*@@MODELS@@*/{}') == 1
src = src.replace('/*@@MODELS@@*/{}', json.dumps(models, separators=(',', ':')))
src = src.replace('@@VERSION@@', (root / 'VERSION').read_text('utf8').strip())
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist/jz-kettle-card.js').write_text(src, 'utf8', newline='\n')
print(f'{len(src) / 1024:.0f} KB, models: {", ".join(models)}')

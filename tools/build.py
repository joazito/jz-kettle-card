"""Builds dist/jz-kettle-card.js: puts the version and the models (images included) into src/jz-kettle-card.js."""
import base64, json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
models = {}
for folder in sorted((root / 'models').iterdir()):
    info = json.loads((folder / 'model.json').read_text('utf8'))
    for layer in ('base', 'jug', 'front', 'mask'):
        f = folder / f'{layer}.webp'
        if f.exists():
            info[layer] = 'data:image/webp;base64,' + base64.b64encode(f.read_bytes()).decode()
    models[folder.name] = info
src = (root / 'src/jz-kettle-card.js').read_text('utf8')
assert src.count('/*@@MODELS@@*/{}') == 1
src = src.replace('/*@@MODELS@@*/{}', json.dumps(models, separators=(',', ':')))
src = src.replace('@@VERSION@@', (root / 'VERSION').read_text('utf8').strip())
(root / 'dist').mkdir(exist_ok=True)
(root / 'dist/jz-kettle-card.js').write_text(src, 'utf8', newline='\n')
print(f'{len(src) / 1024:.0f} KB, models: {", ".join(models)}')

import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
d = {k: json.loads((root/'data'/f'{k}.json').read_text(encoding='utf-8')) for k in ('catalog','partners','events')}
(root/'data.js').write_text('window.SITE_DATA = '+json.dumps(d, ensure_ascii=False)+';\n', encoding='utf-8')
print('data.js обновлён')

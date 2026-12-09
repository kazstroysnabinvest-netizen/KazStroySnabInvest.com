#!/usr/bin/env python3
"""Подбирает и скачивает фото для каталога (Wikimedia Commons, бесплатные лицензии).

Запуск на вашем компьютере (нужен интернет, Python 3):
    python3 tools/fetch_photos.py

Для каждой позиции из data/catalog.json берётся поисковая фраза из поля "q",
фото сохраняется в assets/catalog/<id>.jpg, путь записывается в поле "image".
Авторы и лицензии сохраняются в assets/catalog/CREDITS.txt.
Позиции, у которых "image" уже заполнен, пропускаются. Чтобы заменить фото —
очистите "image" или поменяйте "q" и запустите скрипт снова.
Результат поиска стоит просмотреть глазами: если фото не подошло, замените файл вручную.
"""
import json, os, re, sys, time, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAT = os.path.join(ROOT, 'data', 'catalog.json')
OUT = os.path.join(ROOT, 'assets', 'catalog')
API = 'https://commons.wikimedia.org/w/api.php'
UA = {'User-Agent': 'KazStroySnabSite/1.0 (catalog photo fetch script)'}
used = set()

def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()

def search(q):
    p = {'action': 'query', 'generator': 'search', 'gsrsearch': q + ' filetype:bitmap', 'gsrnamespace': 6,
         'gsrlimit': 15, 'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata|mime', 'iiurlwidth': 800, 'format': 'json'}
    j = json.loads(get(API + '?' + urllib.parse.urlencode(p)))
    pages = sorted(j.get('query', {}).get('pages', {}).values(), key=lambda x: x.get('index', 99))
    for pg in pages:
        ii = (pg.get('imageinfo') or [{}])[0]
        if ii.get('mime') != 'image/jpeg' or ii.get('width', 0) < 700 or pg['title'] in used:
            continue
        meta = ii.get('extmetadata', {})
        lic = meta.get('LicenseShortName', {}).get('value', '')
        if lic and not re.search(r'CC|Public|PD', lic, re.I):
            continue
        return pg['title'], ii.get('thumburl') or ii['url'], lic, re.sub('<[^>]+>', '', meta.get('Artist', {}).get('value', ''))
    return None

def main():
    os.makedirs(OUT, exist_ok=True)
    data = json.load(open(CAT, encoding='utf-8'))
    credits = open(os.path.join(OUT, 'CREDITS.txt'), 'a', encoding='utf-8')
    jobs = [(c, c) for c in data['categories']] + [(it, c) for c in data['categories'] for it in c['items']]
    for obj, cat in jobs:
        if obj.get('image') or not obj.get('q'):
            continue
        try:
            r = search(obj['q'])
            if not r:
                print('НЕТ РЕЗУЛЬТАТА:', obj['q']); continue
            title, url, lic, artist = r
            fn = os.path.join(OUT, obj['id'] + '.jpg')
            open(fn, 'wb').write(get(url))
            used.add(title)
            obj['image'] = 'assets/catalog/%s.jpg' % obj['id']
            credits.write('%s | %s | %s | %s\n' % (obj['id'], title, artist.strip(), lic)); credits.flush()
            print('OK', obj['id'], '<-', title)
        except Exception as e:
            print('ОШИБКА', obj['id'], e)
        time.sleep(0.6)
        json.dump(data, open(CAT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('Готово. Проверьте фото в assets/catalog/ и замените неподходящие вручную.')

if __name__ == '__main__':
    main()

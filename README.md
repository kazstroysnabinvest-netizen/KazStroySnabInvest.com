# KazStroySnab INVEST — сайт

Статический сайт: `index.html`, `style.css`, `script.js` + данные в `data/`.

## Что положить в проект
- `assets/logo.png` — оригинальный логотип (PNG с прозрачным фоном). Без него в шапке виден только alt-текст.
- Фото каталога: положите в `assets/catalog/`, затем в `data/catalog.json` впишите путь в поле `image` (у позиции или у категории: `"image": "assets/catalog/cement.jpg"`).
- Акцентный цвет — переменная `--accent` в начале `style.css` (подставьте цвет из логотипа).

## Фото каталога автоматически
`python3 tools/fetch_photos.py` — скачает фото для всех категорий и товаров (по полю `q` в catalog.json) в `assets/catalog/` и сам впишет пути. Авторы и лицензии — в `assets/catalog/CREDITS.txt`. Неподходящие фото замените вручную тем же именем файла.

## Как добавить товар / категорию (без правки JS)
В `data/catalog.json` добавьте объект в `items` нужной категории:
`{"id":"concrete-09","name":{"ru":"…","kk":"…"},"image":"","desc":{"ru":"","kk":""},"keywords":["слова для поиска"],"sub":"Подкатегория (необязательно)"}`
Если у позиций указано `sub`, на сайте автоматически появятся фильтры подкатегорий. Счётчики и поиск обновятся сами.

## Партнёры и «Жизнь компании»
- `data/partners.json` — `{"name":"…","logo":"assets/partners/file.png"}`
- `data/events.json` — события; `category`: `team`, `projects`, `charity`.

## Локальный запуск
Каталог загружается через fetch, поэтому нужен сервер:
`python3 -m http.server 8000` и откройте http://localhost:8000

## Публикация на GitHub Pages
1. Создайте репозиторий и загрузите содержимое папки (index.html в корне).
2. Settings → Pages → Source: «Deploy from a branch», ветка `main`, папка `/ (root)`.
3. Через минуту сайт откроется по адресу `https://<логин>.github.io/<репозиторий>/`.

## Важно при загрузке на GitHub
Загружайте **содержимое** папки (index.html должен лежать в корне репозитория): `index.html`, `style.css`, `script.js`, `data.js`, папки `assets/` и `data/`.
Данные каталога/партнёров/событий встроены в `data.js`. После правки `data/*.json` пересоберите его: `python3 tools/build_data.py`.

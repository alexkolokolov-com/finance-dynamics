---
name: seo-new-page
description: SEO checklist for every new or reworked public page of vasyaifin.ru («Вася и финансы»). Use whenever you create a page, add a route, change a page H1, title, description or images. Covers - route registration for prerender and sitemap, one H1 without glued words, title up to 60 characters with the brand suffix, own description, canonical, image alt texts, check after deploy. Not for closed pages (/old, /bigbudget, /support-2026, /landing2, /landing-deck, /landing-deck-2, /traffic, /event, /negotiations) and not for legal documents.
---

# SEO-чек-лист новой страницы

Источник правил: аудит сайта 22.10.2026 (разделы 05 «Поиск» и 11 «План работ и скилы»), скилы `blog-article-page` и `event-page`, правила `AGENTS.md`. Решения владельца сайта - 03.12.2026.

Робот (Яндекс, Google, нейросети) получает готовый HTML, собранный `scripts/prerender.mjs`. Всё ниже проверяется именно в этом HTML, а не на экране: на экране может быть красиво, а робот прочитает «Физикафинансов».

## 1. Маршрут

- Новая открытая страница: прямой импорт и `<Route path="/…" element={<Page />} />` в `src/App.tsx`, выше `*`. Отсюда `scripts/routes.mjs` берёт адреса для сборки для роботов и для карты сайта. Нет маршрута - нет страницы в поиске.
- Закрытая страница (служебная, презентация, закончившееся предложение): адрес в `EXCLUDED` в `scripts/routes.mjs`, `Disallow` в `public/robots.txt`, `noindex: true` в `usePageMeta`.
- `lastmod` в карте сайта руками не писать: `scripts/generate-sitemap.mjs` ставит дату последней правки файла страницы в Git.

## 2. Название, описание, canonical

Одним вызовом `usePageMeta({ title, description })`. Статьи блога: `ArticlePage title=… description=…` (скил `blog-article-page`).

- `title`: **до 60 знаков вместе с « · Вася и финансы»**. Хук сам дописывает эти 17 знаков, значит своя часть - **до 43 знаков**. Уникальный на сайте. Посчитать: `node -e "console.log(('Ваше название' + ' · Вася и финансы').length)"`.
- `description`: у каждой страницы свой, о том, что человек получит на странице.
- `canonical` ставит `usePageMeta` сам (с косой чертой в конце). Свой `<link rel="canonical">` не добавлять.
- Картинка для соцсетей: `usePageMeta({ image, imageAlt })`, полный адрес https.

## 3. Главный заголовок H1

- **Один H1 на странице**, о сути страницы, а не только имя бренда. Разный вид для телефона и компьютера делать классами у одного H1, а не вторым скрытым H1.
- **Слова не слипаются.** Текст H1 без оформления должен читаться как фраза. Если строки разбиты на `<span>` / `<br>`, между словами нужен настоящий пробел: `Физика{" "}<br />` или пробел внутри span. Ручные `<br>` лучше не ставить, переносы - через `nbsp()` (скил `event-page`).
- **Буквы, а не знаки.** Если в слове вместо буквы стоит значок (как рубль в «П₽ОФИТ»), H1 содержит только настоящее слово: `<h1><span className="sr-only">ПРОФИТ</span></h1>`. Красивый вид со значком - соседний блок с `aria-hidden="true"` вне H1, с теми же классами и стилями, что были у H1. На экране ничего не меняется.
- **Меняющееся слово** (анимация «лучше / сложнее») - так же: в H1 одна фраза для робота, например «После 40 жизнь может стать лучше или сложнее», анимация - соседним блоком с `aria-hidden="true"` вне H1. `aria-hidden` внутри H1 не помогает: робот всё равно читает этот текст.
- H2 - по одному на секцию, H3 - части внутри секции (скил `event-page`).

## 4. Подписи к картинкам (alt)

- Картинка со смыслом (фото человека, обложка, скриншот, схема с текстом): `alt` словами о том, что на ней. Пример: «Человек 2: через два года покупка квартиры».
- Чистое украшение (значок рядом с подписью, фоновые линии): `alt=""` и `aria-hidden="true"`. Пример верного украшения - значки колеса жизни на /financial-plan, рядом с каждым написано название сферы.
- Фото человека рядом с его именем (кружки в отзывах): `alt="Фото: <имя>"`, без `aria-hidden`. Так решено 03.12.2026.

## Проверка перед выкладкой

1. Маршрут в `src/App.tsx` выше `*`. Закрытая страница - в `EXCLUDED`, `robots.txt`, `noindex`.
2. Длина `title` с хвостом ≤ 60, `description` свой.
3. В консоли на странице: `document.querySelectorAll('h1').length` → `1`; `document.querySelector('h1').textContent.replace(/\s+/g,' ').trim()` → правильная фраза, без склеек и значков.
4. `document.querySelectorAll('img[alt=""]:not([aria-hidden="true"])').length` → `0`.

## Проверка после выкладки (около 4 минут после пуша в main)

1. `https://vasyaifin.ru/sitemap.xml`: адрес есть, `lastmod` сегодняшний.
2. `view-source:https://vasyaifin.ru/<адрес>/`: виден текст страницы, один `<h1>` с правильной фразой, `<title>`, `description`, `canonical`.

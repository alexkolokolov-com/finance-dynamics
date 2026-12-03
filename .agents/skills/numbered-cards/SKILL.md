---
name: numbered-cards
description: Numbered cards block («01», «02», «03»…) for vasyaifin.ru («Вася и финансы»). Use when a page needs steps, stages or a short list of 2-6 points shown as cards with a small number, title and one or two sentences, and whenever the same cards appear on more than one page. Covers look, grid, mobile, and the rule that shared card texts live in one data file.
---

# Нумерованные карточки «01-04»

Источник: аудит сайта 22.10.2026, раздел 07 и раздел 11 («Нумерованные карточки «01-04» - один блок, один источник текста»). Решение владельца сайта - 03.12.2026. Образец - этапы консультации на главной (`src/components/sections/CardConsultations.tsx`) и на `/consultations` (раздел «Как проходит»), тексты обоих - из `src/data/consultationStages.ts`.

## Когда применять

- Шаги, этапы, «как проходит», «что получите» - от 2 до 6 пунктов, у каждого короткий заголовок и одно-два предложения.
- Не для цен (скил `price-block`), не для отзывов (скил `review-block`).

## Как выглядит

Вид - как у образца, классы брать оттуда, новые не придумывать (цвета и отступы - скил `design-tokens`):

- карточка: `bg-card border border-foreground/15 p-7 md:p-8 hard-shadow flex flex-col`;
- сверху маленький номер «01», «02»…: `font-mono text-xs uppercase tracking-widest text-accent mb-5`;
- заголовок карточки - `h3`, одно-три слова: `font-serif-display font-semibold leading-[1.05] tracking-tight`, размер `text-2xl md:text-3xl` (три в ряд) или `text-3xl md:text-4xl` (две в ряд);
- текст - одно-два предложения о том, что получает человек: `font-body text-base text-foreground/75 leading-relaxed`.

Сетка:
- 2 или 4 карточки - две в ряд: `grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8`;
- 3 или 6 карточек - три в ряд: `grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8`;
- на телефоне - друг под другом, в один столбец.

## Один источник текста

- Если одни и те же карточки стоят на двух страницах и больше, тексты хранятся **один раз** в `src/data/<имя>.ts` (массив `{ n, title, text }`). Страницы берут их оттуда и показывают нужное количество (`slice`). Набирать текст карточек прямо в странице второй раз нельзя.
- Пример: `consultationStages` - 4 этапа; главная показывает все 4, `/consultations` - первые 3.
- Карточки, которые есть только на одной странице, можно держать в самой странице.

## Не трогать без задания

Похожие блоки с номерами уже есть на `/corporate`, `/conference`, `/checklist`, `/decisions` и в карточках «Профит» и «Кэшбэк» на главной. Их вид и тексты не менять: правило для новых блоков.

## Проверка перед выкладкой

1. Номера идут по порядку, без пропусков.
2. Заголовки карточек - `h3`, в блоке один `h2`.
3. На 390 px карточки в один столбец, текст не вылезает за рамку.
4. Если карточки на двух страницах - поиск по заголовку карточки в `src/` находит его **только** в файле из `src/data/`.

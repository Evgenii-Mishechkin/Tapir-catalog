# Каталог товаров (Тапир)

Nuxt 4 + TypeScript. Адаптивная вёрстка по макету, БЭМ, SCSS.

## Стек

- **Nuxt 4** + **TypeScript**
- **SCSS** — переменные в `assets/styles/abstracts/_variables.scss`, миксины в `_mixins.scss`
- Стили подключаются модульно через `@use` в `assets/styles/main.scss`
- Именование классов: **БЭМ** (блок__элемент--модификатор)

## Запуск

```bash
npm install
npm run dev
```

Открыть в браузере: http://localhost:3000 (или http://127.0.0.1:3000 на Windows).

## Структура

- `app.vue` — корневой layout + NuxtPage
- `layouts/default.vue` — шапка (LayoutAppHeader), контент, подвал (LayoutAppFooter)
- `pages/index.vue` — главная (кнопка «В каталог» → `/catalog`)
- `pages/catalog/index.vue` — каталог (товары с SSR, «Показать ещё», обработка ошибок)
- `components/layout/` — AppHeader, AppFooter
- `components/catalog/` — ProductCard, ProductGrid
- `components/home/` — Hero
- `components/ui/` — Button (переиспользуемый компонент кнопки)
- `composables/useProducts.ts` — логика загрузки товаров, пагинация, сохранение состояния
- `assets/styles/` — main.scss, abstracts (variables, mixins), base (reset, normalize)
- `types/api.ts` — типы для API товаров

## API

- Товары: `https://test-task-api.tapir.ws/products?page=1&limit=10`

## Особенности реализации

- **SSR** — первая страница товаров рендерится на сервере
- **Пагинация** — кнопка «Показать ещё» загружает следующие страницы
- **Сохранение состояния** — загруженные товары сохраняются в `sessionStorage` и восстанавливаются при возврате на страницу каталога

Макет и детальная вёрстка — по предоставленному дизайну в Figma.

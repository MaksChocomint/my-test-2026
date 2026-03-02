# User Base

Тестовый SPA-проект с авторизацией и CRUD пользователей.

## Возможности

- Экран авторизации (`/login`)
- Защищенная страница пользователей (`/users`)
- Создание, редактирование и удаление пользователя
- Обработка загрузки и ошибок API
- Страница 404

## Технологии

- React 16.14
- TypeScript (`strict`)
- React Router 6
- TanStack Query 4
- Ant Design 5
- styled-components
- axios
- dayjs
- Webpack 5

## Запуск проекта

1. Установить зависимости:

```bash
npm i
```

2. Создать `.env` (или скопировать из `.env.example`):

```env
MOCKAPI_BASE_URL=https://your-project.mockapi.io/api/v1
```

3. Запустить dev-сервер:

```bash
npm run dev
```

4. Собрать production-версию:

```bash
npm run build
```

## Скрипты

- `npm run dev` - запуск `webpack-dev-server` на порту `3000`
- `npm run build` - production-сборка в `dist`

## Переменные окружения

- `MOCKAPI_BASE_URL` - базовый URL API

Значение подставляется в клиентский код на этапе сборки через `DefinePlugin`.

## Роутинг

- `/login` - страница авторизации
- `/users` - защищенная страница пользователей
- `/` - редирект на `/users`
- `*` - страница 404

## Архитектура

Проект организован по слоям FSD:

- `src/app` - инициализация приложения, роутер, провайдеры, глобальные стили
- `src/pages` - страничная композиция
- `src/widgets` - крупные блоки интерфейса
- `src/features` - пользовательские действия (login/logout/create/edit/delete)
- `src/entities` - сущности (`user`)
- `src/shared` - переиспользуемые утилиты и инфраструктура

### Правила модулей

- Межслайсовые импорты идут через `public API` (`index.ts`)
- Глубокие импорты во внутренние сегменты других слайсов не используются
- Направление зависимостей сверху вниз:
  `app -> pages -> widgets -> features -> entities -> shared`

## Структура

```text
src/
  app/
  pages/
  widgets/
  features/
  entities/
  shared/
```

## Примечания

- Версии библиотек сохранены в рамках ограничений тестового задания.
- В production-сборке есть предупреждения webpack по размеру бандла.

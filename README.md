# ИТД+ Социальная сеть

Готовый к деплою на Vercel Next.js проект социальной сети.

## Быстрый старт

### 1. Установка зависимостей

```bash
npm install
```

### 2. Локальный запуск

```bash
npm run dev
```

Открой [http://localhost:3000](http://localhost:3000)

---

## Деплой на Vercel (3 шага)

### Вариант А — через GitHub (рекомендуется)

1. Создай репозиторий на GitHub и загрузи туда все файлы:
   ```bash
   git init
   git add .
   git commit -m "init: ИТД+ social network"
   git remote add origin https://github.com/ТВОЙusername/itd-social.git
   git push -u origin main
   ```

2. Зайди на [vercel.com](https://vercel.com) → **Add New Project**

3. Выбери репозиторий → нажми **Deploy** → готово! 🎉

### Вариант Б — через Vercel CLI

```bash
npm i -g vercel
vercel
```

---

## Структура проекта

```
itd-social/
├── app/
│   ├── globals.css       # Глобальные стили + анимации
│   ├── layout.js         # Root layout
│   └── page.js           # Главная страница (вся логика)
├── components/
│   ├── AdminPanel.js     # Панель администратора (bibnaq)
│   ├── Avatar.js         # Аватар пользователя
│   ├── Badge.js          # Галочки (синие🔵 зелёные🟢)
│   ├── BottomNav.js      # Закруглённая нижняя навигация
│   ├── Compose.js        # Форма создания поста
│   └── PostCard.js       # Карточка поста
├── lib/
│   └── data.js           # Данные: пользователи, посты, роли
└── package.json
```

## Возможности

- 🏠 **Лента** — посты, лайки, репосты
- 🔵🟢 **Значки** — синяя и зелёная галочки для разработчиков
- 👑 **Admin panel** — только для `bibnaq`
  - Обзор статистики
  - Управление ролями пользователей
  - Скрытие/удаление постов
- 🧭 **Закруглённая навигация** — floating pill внизу
- 👤 **Профиль** — статистика, посты пользователя
- 🔔 **Уведомления** — лента активности
- 🔍 **Поиск** — по тегам

## Текущий пользователь

По умолчанию вошедший пользователь — **bibnaq** (администратор).  
Чтобы сменить, отредактируй строку в `lib/data.js`:

```js
export const CURRENT_USER = "bibnaq"; // сменить на другой username
```

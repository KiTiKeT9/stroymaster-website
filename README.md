# СтройМастер — Сайт строительной компании

Современный адаптивный сайт с системой регистрации и базой данных.

## 🚀 Быстрый старт

```bash
npm install
npm start
```

Сайт: http://localhost:3000

## 📱 Страницы

- **Главная** (/) — герой, преимущества, услуги
- **Услуги** (/services) — 4 направления с ценами
- **Контакты** (/contact) — форма обратной связи
- **Вход/Регистрация** — авторизация пользователей

## 🛠️ Технологии

- Node.js + Express
- SQLite (база данных)
- EJS (шаблоны)
- CSS (адаптивный дизайн)

## 📊 База данных

Файл: `db/buildcompany.db`

Таблицы:
- `users` — пользователи
- `contact_requests` — заявки
- `projects` — проекты

Просмотр: `npm run db:view`

## 📁 Структура

```
project/
├── server.js
├── package.json
├── views/
│   ├── index.ejs
│   ├── services.ejs
│   ├── contact.ejs
│   ├── login.ejs
│   └── register.ejs
├── css/style.css
├── js/main.js
└── db/
    ├── database.js
    └── buildcompany.db
```

---

**СтройМастер © 2026**

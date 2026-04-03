# 📋 ИНСТРУКЦИЯ ПО УСТАНОВКЕ И ПЕРЕНОСУ

## 🚀 ПЕРВЫЙ ЗАПУСК

### 1. Проверка Node.js
```bash
node --version
```
Если не установлен — скачайте с https://nodejs.org/ (версия LTS)

### 2. Установка зависимостей
```bash
cd C:\Users\artem\OneDrive\Desktop\keysi\1
npm install
```

### 3. Запуск сервера
```bash
npm start
```

### 4. Открыть сайт
http://localhost:3000

---

## 📦 ПЕРЕНОС НА ДРУГОЙ КОМПЬЮТЕР

### Что копировать:
✅ Папка проекта целиком (кроме node_modules)
✅ Файл package.json

### Что НЕ копировать:
❌ node_modules/ (установится автоматически)
❌ db/*.db (создаются автоматически)

### Порядок действий:

1. **Скопировать папку** на новый компьютер

2. **Открыть консоль** в папке проекта

3. **Установить зависимости:**
   ```bash
   npm install
   ```

4. **Запустить сервер:**
   ```bash
   npm start
   ```

5. **Открыть в браузере:**
   http://localhost:3000

---

## 🔧 ЗАВИСИМОСТИ

Устанавливаются автоматически через `npm install`:

| Пакет | Версия | Назначение |
|-------|--------|------------|
| express | ^5.2.1 | Веб-сервер |
| bcryptjs | ^3.0.3 | Хеширование паролей |
| express-session | ^1.19.0 | Сессии пользователей |
| better-sqlite3 | ^12.8.0 | База данных SQLite |
| connect-sqlite3 | ^0.9.16 | Хранение сессий в SQLite |
| ejs | ^5.0.1 | HTML шаблоны |

---

## 🗄️ БАЗА ДАННЫХ

### Просмотр данных:
```bash
npm run db:view
```

### Через программу:
Установите **DB Browser for SQLite**:
```bash
winget install "DB Browser for SQLite"
```

Откройте файл: `db/buildcompany.db`

---

## 🌐 РАЗВЕРТЫВАНИЕ НА ХОСТИНГЕ

### Вариант 1: VPS сервер

1. Установите Node.js на сервер
2. Загрузите файлы проекта
3. Выполните `npm install --production`
4. Запустите через PM2:
   ```bash
   npm install -g pm2
   pm2 start server.js
   ```

### Вариант 2: Render.com (бесплатно)

1. Зарегистрируйтесь на https://render.com
2. New → Web Service
3. Build: `npm install`
4. Start: `npm start`

---

## ❗ ПРОБЛЕМЫ

### Порт 3000 занят:
```bash
for /f "tokens=5" %i in ('netstat -ano ^| findstr :3000') do taskkill /F /PID %i
```

### Ошибка при установке:
```bash
rmdir /s /q node_modules
npm install
```

### Кэш браузера:
Нажмите **Ctrl+Shift+R** для очистки кэша

---

**СтройМастер © 2026**

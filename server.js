require('dotenv').config();
const express = require('express');
const session = require('express-session');
const pgSession = require('connect-pg-simple')(session);
const bcrypt = require('bcryptjs');
const path = require('path');
const { pool, initDB } = require('./db/database');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/js', express.static(path.join(__dirname, 'js')));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Сессии в PostgreSQL
app.use(session({
    store: new pgSession({
        pool: pool,
        tableName: 'stroymaster_session'
    }),
    secret: process.env.SESSION_SECRET || 'buildcompany-secret-key-change-in-production',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));

function isAuthenticated(req, res, next) {
    if (req.session.userId) {
        res.locals.user = req.session.user;
        return next();
    }
    res.locals.user = null;
    next();
}

app.use(isAuthenticated);

// Валидация российского номера телефона
function validatePhone(phone) {
    if (!phone || phone.trim() === '') return { valid: true };
    const digits = phone.replace(/\D/g, '');
    if (digits.length === 0) return { valid: true };
    if (digits.length === 11 && (digits[0] === '7' || digits[0] === '8')) {
        return { valid: true, normalized: '+7' + digits.substring(1) };
    }
    return { valid: false };
}

// Маршруты
app.get('/', (req, res) => {
    res.render('index', { title: 'Главная' });
});

app.get('/services', (req, res) => {
    res.render('services', { title: 'Услуги' });
});

app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Контакты' });
});

app.get('/login', (req, res) => {
    if (req.session.userId) return res.redirect('/');
    res.render('login', { title: 'Вход', error: null });
});

app.get('/register', (req, res) => {
    if (req.session.userId) return res.redirect('/');
    res.render('register', { title: 'Регистрация', error: null });
});

app.post('/register', async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;
        if (!name || !email || !password) {
            return res.render('register', { title: 'Регистрация', error: 'Заполните обязательные поля' });
        }
        if (password.length < 6) {
            return res.render('register', { title: 'Регистрация', error: 'Пароль минимум 6 символов' });
        }
        if (phone && phone.trim() !== '') {
            const phoneCheck = validatePhone(phone);
            if (!phoneCheck.valid) {
                return res.render('register', { title: 'Регистрация', error: 'Неверный формат телефона. Пример: +7 (XXX) XXX-XX-XX' });
            }
        }
        const { rows } = await pool.query('SELECT * FROM stroymaster_users WHERE email = $1', [email]);
        if (rows.length > 0) {
            return res.render('register', { title: 'Регистрация', error: 'Пользователь уже существует' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const phoneCheck = validatePhone(phone);
        const normalizedPhone = phoneCheck.normalized || phone || null;
        await pool.query(
            'INSERT INTO stroymaster_users (name, email, password, phone, created_at) VALUES ($1, $2, $3, $4, NOW())',
            [name, email, hashedPassword, normalizedPhone]
        );
        res.redirect('/login');
    } catch (error) {
        console.error(error);
        res.render('register', { title: 'Регистрация', error: 'Ошибка при регистрации' });
    }
});

app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.render('login', { title: 'Вход', error: 'Введите email и пароль' });
        }
        const { rows } = await pool.query('SELECT * FROM stroymaster_users WHERE email = $1', [email]);
        if (rows.length === 0) {
            return res.render('login', { title: 'Вход', error: 'Неверный email или пароль' });
        }
        const user = rows[0];
        const isValid = await bcrypt.compare(password, user.password);
        if (!isValid) {
            return res.render('login', { title: 'Вход', error: 'Неверный email или пароль' });
        }
        req.session.userId = user.id;
        req.session.user = { id: user.id, name: user.name, email: user.email };
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.render('login', { title: 'Вход', error: 'Ошибка при входе' });
    }
});

app.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) console.error(err);
        res.redirect('/');
    });
});

app.post('/contact', async (req, res) => {
    try {
        const { name, email, phone, message } = req.body;
        if (!name || !email || !message) {
            return res.render('contact', { title: 'Контакты', success: null, error: 'Заполните обязательные поля' });
        }
        if (phone && phone.trim() !== '') {
            const phoneCheck = validatePhone(phone);
            if (!phoneCheck.valid) {
                return res.render('contact', { title: 'Контакты', success: null, error: 'Неверный формат телефона. Пример: +7 (XXX) XXX-XX-XX' });
            }
        }
        const phoneCheck = validatePhone(phone);
        const normalizedPhone = phoneCheck.normalized || phone || null;
        await pool.query(
            'INSERT INTO stroymaster_contact_requests (name, email, phone, message, created_at) VALUES ($1, $2, $3, $4, NOW())',
            [name, email, normalizedPhone, message]
        );
        res.render('contact', { title: 'Контакты', success: 'Сообщение отправлено!', error: null });
    } catch (error) {
        console.error(error);
        res.render('contact', { title: 'Контакты', success: null, error: 'Ошибка отправки' });
    }
});

// Запуск сервера
initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Сервер запущен: http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error('Ошибка инициализации БД:', err);
    process.exit(1);
});

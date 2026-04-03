const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Инициализация таблиц
async function initDB() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS stroymaster_users (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            phone VARCHAR(20),
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS stroymaster_contact_requests (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL,
            phone VARCHAR(20),
            message TEXT NOT NULL,
            status VARCHAR(50) DEFAULT 'new',
            created_at TIMESTAMP DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS stroymaster_projects (
            id SERIAL PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            description TEXT,
            image VARCHAR(255),
            category VARCHAR(100),
            year INTEGER,
            created_at TIMESTAMP DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS stroymaster_session (
            sid VARCHAR NOT NULL PRIMARY KEY,
            sess JSON NOT NULL,
            expire TIMESTAMP NOT NULL
        );
    `);

    // Проверка на наличие тестовых проектов
    const { rows } = await pool.query('SELECT COUNT(*) as count FROM stroymaster_projects');
    if (parseInt(rows[0].count) === 0) {
        const projects = [
            ['Жилой комплекс "Северный"', 'Многоэтажный жилой комплекс из 12 зданий', '/images/project1.jpg', 'Жилое строительство', 2025],
            ['Торговый центр "Галактика"', 'Торгово-развлекательный центр площадью 50 000 м²', '/images/project2.jpg', 'Коммерческое строительство', 2024],
            ['Коттеджный поселок "Лесной"', '30 индивидуальных домов в экологически чистом районе', '/images/project3.jpg', 'Загородное строительство', 2025],
            ['Офисный центр "Бизнес-Плаза"', 'Бизнес-центр класса А, 25 этажей', '/images/project4.jpg', 'Коммерческое строительство', 2024],
            ['ЖК "Набережный"', 'Элитный жилой комплекс на берегу реки', '/images/project5.jpg', 'Жилое строительство', 2026],
            ['Спортивный комплекс "Олимп"', 'Современный спорткомплекс с бассейном', '/images/project6.jpg', 'Общественное строительство', 2025]
        ];

        for (const p of projects) {
            await pool.query(
                'INSERT INTO stroymaster_projects (title, description, image, category, year) VALUES ($1, $2, $3, $4, $5)',
                p
            );
        }
        console.log('Добавлены тестовые проекты');
    }

    console.log('База данных инициализирована');
}

module.exports = { pool, initDB };

require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
});

async function viewDB() {
    console.log('\n=== БАЗА ДАННЫХ СТРОЙМАСТЕР ===\n');

    // 1. Пользователи
    console.log('👥 ПОЛЬЗОВАТЕЛИ (users):');
    console.log('─'.repeat(80));
    try {
        const { rows: users } = await pool.query('SELECT id, name, email, phone, created_at FROM stroymaster_users');
        if (users.length === 0) {
            console.log('   Нет записей');
        } else {
            console.table(users.map(u => ({
                ID: u.id,
                Имя: u.name,
                Email: u.email,
                Телефон: u.phone || '—',
                'Дата регистрации': new Date(u.created_at).toLocaleString('ru-RU')
            })));
        }
    } catch (e) {
        console.log('   Ошибка:', e.message);
    }

    // 2. Заявки
    console.log('\n📩 ЗАЯВКИ (contact_requests):');
    console.log('─'.repeat(80));
    try {
        const { rows: requests } = await pool.query(`
            SELECT id, name, email, phone, message, status, created_at
            FROM stroymaster_contact_requests
            ORDER BY created_at DESC
        `);
        if (requests.length === 0) {
            console.log('   Нет записей');
        } else {
            console.table(requests.map(r => ({
                ID: r.id,
                Имя: r.name,
                Email: r.email,
                Телефон: r.phone || '—',
                Сообщение: r.message.substring(0, 50) + (r.message.length > 50 ? '...' : ''),
                Статус: r.status,
                Дата: new Date(r.created_at).toLocaleString('ru-RU')
            })));
        }
    } catch (e) {
        console.log('   Ошибка:', e.message);
    }

    // 3. Проекты
    console.log('\n🏗️ ПРОЕКТЫ (projects):');
    console.log('─'.repeat(80));
    try {
        const { rows: projects } = await pool.query('SELECT id, title, category, year FROM stroymaster_projects');
        if (projects.length === 0) {
            console.log('   Нет записей');
        } else {
            console.table(projects.map(p => ({
                ID: p.id,
                Название: p.title,
                Категория: p.category,
                Год: p.year
            })));
        }
    } catch (e) {
        console.log('   Ошибка:', e.message);
    }

    // Статистика
    console.log('\n📊 СТАТИСТИКА:');
    console.log('─'.repeat(80));
    const { rows: uc } = await pool.query('SELECT COUNT(*) as count FROM stroymaster_users');
    const { rows: rc } = await pool.query('SELECT COUNT(*) as count FROM stroymaster_contact_requests');
    const { rows: pc } = await pool.query('SELECT COUNT(*) as count FROM stroymaster_projects');

    console.log(`   👥 Пользователей: ${uc[0].count}`);
    console.log(`   📩 Заявок: ${rc[0].count}`);
    console.log(`   🏗️ Проектов: ${pc[0].count}`);

    console.log('\n' + '='.repeat(80));
    console.log('💡 Для просмотра в браузере: https://console.neon.tech → SQL Editor');
    console.log('='.repeat(80) + '\n');

    await pool.end();
}

viewDB().catch(err => {
    console.error('Ошибка:', err);
    process.exit(1);
});

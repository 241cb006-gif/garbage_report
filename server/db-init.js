const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function initDB() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASS,
        port: process.env.DB_PORT || 3306,
        multipleStatements: true
    });

    console.log('Connected to MySQL server.');

    try {
        const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
        console.log('Reading schema.sql...');

        await connection.query(sql);
        console.log('✅ Database and tables created successfully!');
    } catch (err) {
        console.error('❌ Error initializing database:', err.message);
    } finally {
        await connection.end();
    }
}

initDB();

const mysql = require('mysql2/promise');

const dbPool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'massage_booking',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Verify Database Connection
dbPool.getConnection()
    .then(connection => {
        console.log('✅ Connected to MySQL Database!');
        connection.release();
    })
    .catch(err => {
        console.error('❌ Database connection failed:', err.message);
    });

module.exports = dbPool;

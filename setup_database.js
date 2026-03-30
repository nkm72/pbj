/**
 * AURA | SQL Database Setup Utility
 * Run this using: node setup_database.js
 * Make sure you have the 'mysql2' package installed: npm install mysql2
 */

const mysql = require('mysql2');

// 1. Enter your MySQL Credentials here
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Default for XAMPP is root
    password: '',      // Default for XAMPP is empty
    database: 'aura_peanut_butter'
});

// 2. Connect and Create Tables
connection.connect(err => {
    if (err) {
        console.error('❌ ERROR: Could not connect to MySQL. Ensure XAMPP/MySQL is running.');
        console.error(err);
        return;
    }
    console.log('✅ Connected to MySQL successfully!');

    // Create Orders Table
    const createOrders = `
        CREATE TABLE IF NOT EXISTS orders (
            id INT AUTO_INCREMENT PRIMARY KEY,
            order_id VARCHAR(20) NOT NULL UNIQUE,
            customer_name VARCHAR(255),
            total_amount DECIMAL(10, 2),
            status VARCHAR(50) DEFAULT 'processing',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;

    connection.query(createOrders, (err) => {
        if (err) throw err;
        console.log('📦 Orders table is ready.');
        
        // Success
        console.log('--------------------------------------------------');
        console.log('🚀 YOUR AURA SQL DATABASE IS OFFICIALLY CREATED!');
        console.log('You can now view it in PHPMyAdmin at http://localhost/phpmyadmin');
        console.log('--------------------------------------------------');
        connection.end();
    });
});

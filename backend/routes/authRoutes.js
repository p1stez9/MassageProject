const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const dbPool = require('../config/db');

// Register Endpoint
router.post('/register', async (req, res) => {
    try {
        const { username, password, fullName } = req.body;

        if (!username || !password || !fullName) {
            return res.status(400).json({ success: false, message: 'กรุณากรอกข้อมูลให้ครบถ้วน' });
        }

        const [existing] = await dbPool.query('SELECT * FROM users WHERE username = ?', [username]);
        if (existing.length > 0) {
            return res.status(400).json({ success: false, message: 'อีเมลนี้ถูกใช้งานแล้ว' });
        }

        // Hash the password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const id = 'USR-' + Date.now();
        // Default role is 'user'
        const role = 'user';
        
        await dbPool.query(
            'INSERT INTO users (id, username, password, fullName, role) VALUES (?, ?, ?, ?, ?)',
            [id, username, hashedPassword, fullName, role]
        );

        return res.status(201).json({ 
            success: true, 
            message: 'สมัครสมาชิกสำเร็จ', 
            user: { id, username, fullName, role } 
        });
    } catch (error) {
        console.error('Register Error:', error);
        return res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาดในการสมัครสมาชิก' });
    }
});

// Login Endpoint
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ success: false, message: 'กรุณากรอกอีเมลและรหัสผ่าน' });
        }

        const [users] = await dbPool.query('SELECT * FROM users WHERE username = ?', [username]);
        
        if (users.length === 0) {
            return res.status(401).json({ success: false, message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' });
        }

        const user = users[0];
        
        // Compare password hash
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' });
        }

        return res.json({ 
            success: true, 
            message: 'เข้าสู่ระบบสำเร็จ',
            user: {
                id: user.id,
                username: user.username,
                fullName: user.fullName,
                role: user.role || 'user'
            }
        });
    } catch (error) {
        console.error('Login Error:', error);
        return res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ' });
    }
});

module.exports = router;

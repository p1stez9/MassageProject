const express = require('express');
const router = express.Router();
const dbPool = require('../config/db');
const { upload } = require('../middleware/upload');

// Get All Therapists
router.get('/', async (req, res) => {
    try {
        const [therapists] = await dbPool.query('SELECT * FROM therapists ORDER BY createdAt DESC');
        res.json({ success: true, therapists });
    } catch (error) {
        console.error('Get Therapists Error:', error);
        res.status(500).json({ success: false, message: 'ไม่สามารถดึงข้อมูลหมอนวดได้' });
    }
});

// Admin Add Therapist
router.post('/admin', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'กรุณาอัปโหลดรูปภาพหมอนวด' });
        }

        const { name, specialty, experience } = req.body;
        
        if (!name || !specialty || !experience) {
            return res.status(400).json({ success: false, message: 'กรุณากรอกข้อมูลให้ครบถ้วน' });
        }

        const id = 'TRP-' + Date.now();
        const image = req.file.filename;

        await dbPool.query(
            'INSERT INTO therapists (id, name, specialty, experience, image) VALUES (?, ?, ?, ?, ?)',
            [id, name, specialty, experience, image]
        );

        const [newTherapist] = await dbPool.query('SELECT * FROM therapists WHERE id = ?', [id]);

        res.status(201).json({ 
            success: true, 
            message: 'เพิ่มหมอนวดสำเร็จ',
            therapist: newTherapist[0]
        });
    } catch (error) {
        console.error('Add Therapist Error:', error);
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาดในการเพิ่มหมอนวด' });
    }
});

// Admin Delete Therapist
router.delete('/admin/:id', async (req, res) => {
    try {
        const therapistId = req.params.id;

        const [result] = await dbPool.query('DELETE FROM therapists WHERE id = ?', [therapistId]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'ไม่พบหมอนวดที่ต้องการลบ' });
        }

        res.json({ success: true, message: 'ลบหมอนวดสำเร็จ' });
    } catch (error) {
        console.error('Delete Therapist Error:', error);
        res.status(500).json({ success: false, message: 'ไม่สามารถลบหมอนวดได้' });
    }
});

module.exports = router;

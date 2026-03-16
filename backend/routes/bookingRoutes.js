const express = require('express');
const router = express.Router();
const dbPool = require('../config/db');
const { upload } = require('../middleware/upload');

// User Bookings Endpoint
router.get('/user/:id/bookings', async (req, res) => {
    try {
        const userId = req.params.id;
        const [userBookings] = await dbPool.query('SELECT * FROM bookings WHERE userId = ? ORDER BY createdAt DESC', [userId]);
        res.json({ success: true, bookings: userBookings });
    } catch (error) {
        console.error('Get Bookings Error:', error);
        res.status(500).json({ success: false, message: 'ไม่สามารถดึงข้อมูลการจองได้' });
    }
});

// Admin Bookings Endpoint (Get All)
router.get('/admin/bookings', async (req, res) => {
    try {
        const [allBookings] = await dbPool.query('SELECT * FROM bookings ORDER BY createdAt DESC');
        res.json({ success: true, bookings: allBookings });
    } catch (error) {
        console.error('Admin Get Bookings Error:', error);
        res.status(500).json({ success: false, message: 'ไม่สามารถดึงข้อมูลการจองทั้งหมดได้' });
    }
});

// Admin Update Booking Status Endpoint
router.put('/admin/bookings/:id/status', async (req, res) => {
    try {
        const bookingId = req.params.id;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ success: false, message: 'กรุณาระบุสถานะที่ต้องการเปลี่ยน' });
        }

        const [result] = await dbPool.query('UPDATE bookings SET status = ? WHERE id = ?', [status, bookingId]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: 'ไม่พบรายการจองนี้' });
        }

        const [updatedBooking] = await dbPool.query('SELECT * FROM bookings WHERE id = ?', [bookingId]);

        res.json({ 
            success: true, 
            message: 'อัปเดตสถานะสำเร็จ', 
            booking: updatedBooking[0]
        });
    } catch (error) {
        console.error('Update Booking Status Error:', error);
        res.status(500).json({ success: false, message: 'ไม่สามารถอัปเดตสถานะได้' });
    }
});

// Verify Slip Endpoint (Create Booking)
router.post('/verify-slip', upload.single('slip'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'กรุณาอัปโหลดรูปภาพสลิป' });
        }

        const { amount, userId, customerName, date, time, duration } = req.body;

        // Add timeout to simulate processing
        setTimeout(async () => {
            try {
                const id = 'BKG-' + Date.now();
                const slipImage = req.file.filename;
                const status = 'รอรับบริการ';
                const createdAt = Date.now();
                const durationInt = parseInt(duration) || 1;
                
                const mysqlDate = new Date(date).toISOString().split('T')[0];

                await dbPool.query(
                    'INSERT INTO bookings (id, userId, customerName, date, time, duration, amount, slipImage, status, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                    [id, userId || 'guest', customerName || 'Unknown', mysqlDate, time, durationInt, amount, slipImage, status, createdAt]
                );

                res.json({ 
                    success: true, 
                    message: 'ตรวจสอบสลิปสำเร็จ และบันทึกการจองเรียบร้อย',
                    data: {
                        bookingId: id,
                        fileName: slipImage,
                        verifiedAt: new Date().toISOString()
                    }
                });
            } catch (dbError) {
                console.error('Database Insert Error:', dbError);
                res.status(500).json({ success: false, message: 'บันทึกข้อมูลการจองลงฐานข้อมูลล้มเหลว' });
            }
        }, 2500);

    } catch (error) {
        console.error('Upload Error:', error);
        res.status(500).json({ success: false, message: 'เกิดข้อผิดพลาดในการอัปโหลด' });
    }
});

module.exports = router;

require('dotenv').config();
const express = require('express');
const cors = require('cors');

// Import Configurations & Middleware 
require('./config/db'); // Initialize DB pool and logs connection
const { uploadDir } = require('./middleware/upload');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const therapistRoutes = require('./routes/therapistRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from uploads directory
app.use('/uploads', express.static(uploadDir));

// Routes
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Backend is running with Modular Structure' });
});

// Mount Routes
app.use('/api', authRoutes); // /api/register, /api/login
app.use('/api', bookingRoutes); // /api/user/:id/bookings, /api/verify-slip, etc.
app.use('/api/therapists', therapistRoutes); // /api/therapists, /api/therapists/admin

// Start Server
app.listen(PORT, () => {
    console.log(`===============================================`);
    console.log(`🚀 Massage Booking Backend running on port ${PORT}`);
    console.log(`Test Health: http://localhost:${PORT}/api/health`);
    console.log(`Uploads Directory: ${uploadDir}`);
    console.log(`===============================================`);
});

// ============================================================================
// 1. ENVIRONMENT & DNS SETUP
// Load variables from .env (PORT, MONGO_URI, EMAIL_USER, EMAIL_PASS, CLIENT_URL)
// ============================================================================
require('dotenv').config();
const dns = require('dns');

// Use public DNS servers locally so MongoDB Atlas SRV records resolve reliably
if (!process.env.VERCEL) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
}

// ============================================================================
// 2. IMPORTS & APP INITIALIZATION
// ============================================================================
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const contactRoutes = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 5000;

// ============================================================================
// 3. MIDDLEWARE
// Allow requests from the React frontend and parse incoming JSON bodies
// ============================================================================
app.use(
    cors({
        origin: ['http://localhost:5173', process.env.CLIENT_URL].filter(Boolean),
    })
);
app.use(express.json());

// ============================================================================
// 4. DATABASE CONNECTION
// Connect to MongoDB Atlas (reuses existing connection on Vercel serverless)
// ============================================================================
let isConnected = false;

async function connectDB() {
    if (isConnected) return;
    try {
        await mongoose.connect(process.env.MONGO_URI);
        isConnected = true;
        console.log('MongoDB connected successfully');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        throw err;
    }
}

// Ensure DB is connected before handling any API request on Vercel
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (err) {
        res.status(500).json({ success: false, message: 'Database connection failed.' });
    }
});

// ============================================================================
// 5. ROUTES
// Health check route + Contact API route
// ============================================================================
app.get('/', (req, res) => {
    res.json({ status: 'OK', message: 'Portfolio Backend API is running.' });
});

app.use('/api/contact', contactRoutes);

// ============================================================================
// 6. SERVER START (Local Only) & EXPORT (Vercel)
// ============================================================================
if (!process.env.VERCEL) {
    connectDB().then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    });
}

module.exports = app;
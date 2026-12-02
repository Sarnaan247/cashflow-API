const express = require('express');

const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');

const studentRoutes = require('./routes/studentRoutes');

const app = express();

// Middleware to read JSON data
app.use(express.json());

// AUTHENTICATION ROUTES
app.use('/api/auth', authRoutes);

// STUDENT ROUTES
app.use('/students', studentRoutes);

// HOME ROUTE
app.get('/', (req, res) => {
    res.send('Welcome to Student Management Register Home Page!');
});

// ABOUT ROUTE
app.get('/about', (req, res) => {
    res.send('This is the About page of Student Management Register.');
});

// START SERVER
const PORT = 3000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Express server running on port ${PORT}`);
    });
});
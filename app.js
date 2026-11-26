
const express = require('express');
const cors = require('cors');

const logger = require('./middleware/logger');
const employeeRoutes = require('./routes/employeeRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// Home Route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Employee Management API is Running'
    });
});

// Employee Routes
app.use('/api/employees', employeeRoutes);

// 404 Route
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route Not Found'
    });
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;

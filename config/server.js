
const express = require('express');
const app = express();

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api/v1/user', require('../routes/userRouter'));
app.use('/api/v1/admin', require('../routes/adminRouter'));
app.use('/api/v1/vendor', require('../routes/vendorRouter'));

module.exports = app;

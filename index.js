require('node:dns').setServers(['1.1.1.1', '8.8.8.8']);
require('dotenv').config();

const app = require('./config/server');
const dbConnection = require('./config/dbConnection');

const startServer = async () => {
    try {
        await dbConnection();

        const port = process.env.PORT || 5000;

        app.listen(port, () => {
            console.log("Server is running...");
        });

    } catch (error) {
        console.log("Application startup failed:", error);
    }
};

startServer();

module.exports = app;
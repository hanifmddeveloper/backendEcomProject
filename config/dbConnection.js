
const mongoose = require('mongoose');

async function dbConnection() {
    try {
        await mongoose.connect(process.env.MONGODB_URL);

        console.log("Database is connected...");

    } catch (err) {
        console.log("Database is not connected..", err.message);
        throw err;
    }
}

module.exports = dbConnection;

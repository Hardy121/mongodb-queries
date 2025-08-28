const mongoose = require('mongoose');


async function connectDB() {
    try {
        const conn = await mongoose.connect('mongodb://localhost:27017/blog-app');
        return conn.connection.db
    } catch (error) {
        console.error("DB connection error:", error);

    }
}

module.exports = connectDB
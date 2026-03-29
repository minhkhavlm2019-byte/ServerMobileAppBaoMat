const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        // Lấy đường dẫn từ file .env, nếu không có thì dùng mặc định ở local
        const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/smartlock_db';
        
        await mongoose.connect(uri);
        console.log('[Database] Kết nối MongoDB (smartlock_db) thành công!');
    } catch (error) {
        console.error('[Database] Lỗi kết nối MongoDB:', error.message);
        // Thoát tiến trình nếu DB sập để tránh lỗi dây chuyền
        process.exit(1);
    }
};

module.exports = connectDB;
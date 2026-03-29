require('dotenv').config();
const express = require('express');
const apiRoutes = require('./src/routes/api');
require('./src/config/mqtt'); // Kích hoạt kết nối MQTT

const connectDB = require('./src/config/database');
const User = require('./src/models/User');
const History = require('./src/models/History');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware giúp Server đọc được dữ liệu JSON từ App gửi lên
app.use(express.json());

// Gắn toàn bộ routes API vào đường dẫn gốc là /api
app.use('/api', apiRoutes);

// VIẾT MỘT HÀM TẠO TÀI KHOẢN MẶC ĐỊNH
const createDefaultUser = async () => {
    try {
        // Kiểm tra xem tài khoản 'admin' đã có trong DB chưa
        const userExists = await User.findOne({ username: 'admin' });
        
        if (!userExists) {
            // Nếu chưa có thì tạo mới
            const defaultUser = new User({ 
                username: 'admin', 
                password: '123' // Mật khẩu này sẽ tự động bị băm ra nhờ file User.js
            });
            await defaultUser.save();
            console.log('[Database] Đã tạo tài khoản test mặc định -> Username: admin | Pass: 123');
        }
    } catch (error) {
        console.error('[Database] Lỗi khi tạo tài khoản mặc định:', error);
    }
};

// KHỞI ĐỘNG DB, SAU ĐÓ TẠO USER, RỒI MỚI CHẠY SERVER
connectDB().then(() => {
    createDefaultUser(); // Gọi hàm tạo user sau khi DB đã kết nối
    
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`[Server] Đang chạy tại http://0.0.0.0:${PORT}`);
        console.log(`[Server] Sẵn sàng nhận API tại http://0.0.0.0:${PORT}/api/unlock`);
    });
}).catch(err => {
    console.error('[Server] Không thể khởi động do lỗi kết nối DB:', err);
});
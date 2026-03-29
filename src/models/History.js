const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
    action: {
        type: String,
        required: true,
        enum: ['UNLOCK', 'LOCK'] // Chỉ cho phép lưu 2 chữ này để chống rác dữ liệu
    },
    actor: {
        type: String,
        default: 'App User' // Tạm thời để mặc định. Về sau có làm tính năng Đăng nhập thì truyền tên người dùng (username) vào đây
    },
    status: {
        type: String,
        default: 'SUCCESS'
    },
    timestamp: {
        type: Date,
        default: Date.now // Tự động lấy thời gian hiện tại lúc ghi
    }
});

// Tạo bảng (collection) tên là 'histories' trong MongoDB
module.exports = mongoose.model('History', historySchema);
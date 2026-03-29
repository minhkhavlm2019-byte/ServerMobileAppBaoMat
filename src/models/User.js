const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    email: { type: String, default: '' },       // Thêm dòng này
    pin: { type: String, default: '123456' }    // Thêm dòng này
});

// Hàm chạy ngầm: Tự động mã hóa (hash) mật khẩu ngay trước khi lưu vào DB
userSchema.pre('save', async function() {
    // Nếu mật khẩu không bị thay đổi thì bỏ qua, đi tiếp luôn
    if (!this.isModified('password')) return;
    
    // Tạo "muối" (salt) để tăng độ khó giải mã, rồi băm mật khẩu ra
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

module.exports = mongoose.model('User', userSchema);
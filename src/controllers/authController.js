const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Lấy chữ ký bí mật từ file .env (nếu không có thì dùng chuỗi dự phòng)
const JWT_SECRET = process.env.JWT_SECRET || 'SmartLock_SecretKey_123';

// 1. ĐĂNG KÝ (Tạo tài khoản mới để test)
exports.register = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Kiểm tra xem tên đăng nhập đã có ai xài chưa
        const userExists = await User.findOne({ username });
        if (userExists) {
            return res.status(400).json({ error: 'Tài khoản này đã tồn tại!' });
        }

        // Tạo user và lưu (Mật khẩu sẽ tự động bị mã hóa nhờ file User.js)
        const user = new User({ username, password });
        await user.save();
        
        res.status(201).json({ message: 'Tạo tài khoản thành công!' });
    } catch (error) {
        res.status(500).json({ error: 'Lỗi server khi đăng ký' });
    }
};

// 2. ĐĂNG NHẬP
exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Tìm user trong DB
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ error: 'User not found' });
        }

        // Đem mật khẩu người dùng nhập so sánh với mật khẩu đã mã hóa trong DB
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Pass not matched' });
        }

        // Nếu đúng, cấp 1 cái Token (thẻ bài) có hạn dùng 1 ngày
        const token = jwt.sign(
            { id: user._id, username: user.username }, 
            JWT_SECRET, 
            { expiresIn: '1d' }
        );

        res.json({ 
            message: 'Đăng nhập thành công!', 
            token: token 
        });
    } catch (error) {
        res.status(500).json({ error: 'Lỗi server khi đăng nhập' });
    }
};

// 3. ĐĂNG XUẤT
exports.logout = (req, res) => {
    // Với công nghệ JWT, việc Đăng xuất chủ yếu diễn ra ở App Android (App tự xóa Token đi).
    // Ở server chỉ cần trả về câu chào tạm biệt là đủ.
    res.json({ message: 'Đăng xuất thành công! Vui lòng xóa Token trên App.' });
};
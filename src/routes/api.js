const express = require('express');
const router = express.Router();

// Gọi các Controller
const lockController = require('../controllers/lockController');
const authController = require('../controllers/authController');

// Khai báo Model User (ĐÂY LÀ DÒNG FIX LỖI)
const User = require('../models/User');

// API Khóa cửa
// Khi App gọi POST vào /api/unlock, sẽ chạy hàm unlockDoor
router.post('/unlock', lockController.unlockDoor);

// API Xác thực
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);

// API Cập nhật thông tin User
router.post('/update-profile', async (req, res) => {
    // Nhận dữ liệu từ Android gửi lên
    const { username, newEmail, newPassword, newPin } = req.body;

    try {
        let user = await User.findOne({ username: username });
        if (!user) return res.status(404).json({ message: "Không tìm thấy user" });

        // Cập nhật các trường nếu có nhập
        if (newEmail) user.email = newEmail;
        if (newPin) user.pin = newPin;
        if (newPassword) user.password = newPassword; // Mật khẩu sẽ tự bị băm (hash) lại

        await user.save();
        res.status(200).json({ 
            message: "Cập nhật hồ sơ thành công!",
            email: user.email,
            pin: user.pin
        });
    } catch (error) {
        console.error("Lỗi update:", error);
        res.status(500).json({ message: "Lỗi Server" });
    }
});

module.exports = router;
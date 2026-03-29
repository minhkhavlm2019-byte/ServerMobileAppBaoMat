const mqttClient = require('../config/mqtt');
const History = require('../models/History');

exports.unlockDoor = (req, res) => {
    const { cmd } = req.body;
    
    // Kiểm tra dữ liệu App gửi lên
    if (!cmd || cmd !== 'UNLOCK') {
        return res.status(400).json({ error: 'Lệnh không hợp lệ!' });
    }
    
    // Đóng gói JSON và bắn qua MQTT
    const payload = JSON.stringify({ cmd });
    mqttClient.publish('smartlock/control', payload);
    
    console.log(`[Controller] Đã gửi lệnh thực thi: ${payload}`);
    
    return res.json({ 
        status: 'OK', 
        message: 'Lệnh mở cửa đã được gửi tới ESP32!' 
    });
};
exports.unlockDoor = async (req, res) => { 
    const { cmd } = req.body;
    
    if (!cmd || cmd !== 'UNLOCK') {
        return res.status(400).json({ error: 'Lệnh không hợp lệ!' });
    }
    
    // 1. Bắn lệnh MQTT
    const payload = JSON.stringify({ cmd });
    mqttClient.publish('smartlock/control', payload);
    console.log(`[Controller] Đã gửi lệnh thực thi: ${payload}`);
    
    // 2. Lưu vào Database
    try {
        const newRecord = new History({ action: 'UNLOCK' });
        await newRecord.save();
        console.log('[Database] Đã lưu lịch sử mở cửa vào MongoDB');
    } catch (err) {
        console.error('[Database] Lỗi không lưu được lịch sử:', err);
    }
    
    return res.json({ 
        status: 'OK', 
        message: 'Lệnh mở cửa đã được gửi và lưu lịch sử!' 
    });
};
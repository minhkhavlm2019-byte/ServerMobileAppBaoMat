const mqtt = require('mqtt');
require('dotenv').config();

// Kết nối tới Broker dựa trên biến môi trường
const client = mqtt.connect(process.env.MQTT_BROKER);

client.on('connect', () => {
    console.log('[MQTT] Đã kết nối tới Broker thành công!');
});

client.on('error', (err) => {
    console.error('[MQTT] Lỗi kết nối:', err);
});

module.exports = client;
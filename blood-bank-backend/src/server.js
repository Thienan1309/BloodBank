const express = require('express');
const cors = require('cors');
require('./config/db');

const app = express();

// 1. Middlewares cơ bản (Connectors)
app.use(cors()); // Cho phép Frontend (React) gọi API
app.use(express.json()); // Phân tích body JSON từ Request

// Kiểm tra server sống
app.get('/api/health', (req, res) => {
    res.status(200).json({ message: '🚀 Hệ thống Blood Bank Backend đang hoạt động!' });
});

// (Tạm thời để trống chỗ này, sau khi viết xong Module Auth/Donor, chúng ta sẽ import route vào đây)
 app.use('/api/auth', require('./modules/auth/auth.route'));
  app.use('/api/donors', require('./modules/donor/donor.route'));

// 2. Khởi động Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server đang chạy tại cổng http://localhost:${PORT}`);
});
const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    // 1. Lấy token từ header của Request gửi lên
    const authHeader = req.header('Authorization');
    const token = authHeader && authHeader.split(' ')[1]; // Định dạng chuẩn: "Bearer <token>"

    if (!token) {
        return res.status(401).json({ message: 'Từ chối truy cập! Không tìm thấy Token.' });
    }

    try {
        // 2. Giải mã token bằng Secret Key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // 3. Gắn thông tin user vào request để các hàm phía sau dùng được
        req.user = decoded; 
        
        // 4. Cho phép đi tiếp vào Controller
        next(); 
    } catch (error) {
        res.status(403).json({ message: 'Token không hợp lệ hoặc đã hết hạn!' });
    }
};

module.exports = verifyToken;
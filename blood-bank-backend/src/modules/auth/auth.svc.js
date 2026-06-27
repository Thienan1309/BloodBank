const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../../config/db');

// Xử lý Đăng ký
const registerUser = async (email, password, role) => {
    // 1. Kiểm tra xem email đã tồn tại chưa
    const [existingUsers] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
        throw new Error('Email này đã được sử dụng!');
    }

    // 2. Băm mật khẩu (Hash) để bảo mật
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Lưu vào Database
    const [result] = await db.execute(
        'INSERT INTO users (email, password, role) VALUES (?, ?, ?)',
        [email, hashedPassword, role]
    );

    return result.insertId;
};

// Xử lý Đăng nhập
const loginUser = async (email, password) => {
    // 1. Tìm user trong DB
    const [users] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    const user = users[0];
    
    if (!user) throw new Error('Email không tồn tại!');

    // 2. So sánh mật khẩu
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error('Mật khẩu không chính xác!');

    // 3. Tạo Token (Thẻ ra vào)
    const payload = {
        id: user.id,
        role: user.role
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

    return { token, user: { id: user.id, email: user.email, role: user.role } };
};

module.exports = { registerUser, loginUser };
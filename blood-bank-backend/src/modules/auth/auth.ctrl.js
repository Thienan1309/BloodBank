const authService = require('./auth.svc');

const register = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        
        // Kiểm tra dữ liệu đầu vào
        if (!email || !password || !role) {
            return res.status(400).json({ message: 'Vui lòng nhập đủ email, password và role' });
        }

        const newUserId = await authService.registerUser(email, password, role);
        res.status(201).json({ message: 'Đăng ký thành công!', userId: newUserId });
        
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await authService.loginUser(email, password);
        
        res.status(200).json({
            message: 'Đăng nhập thành công!',
            data: result
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { register, login };
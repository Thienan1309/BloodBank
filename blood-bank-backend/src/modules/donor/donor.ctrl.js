const donorService = require('./donor.svc');

const addOrUpdateProfile = async (req, res) => {
    try {
        // Lấy userId từ token (đã được middleware giải mã và gắn vào req.user)
        const userId = req.user.id; 
        
        const { fullName, bloodGroup, phoneNumber, address } = req.body;

        if (!fullName || !bloodGroup || !phoneNumber || !address) {
            return res.status(400).json({ message: 'Vui lòng điền đầy đủ thông tin!' });
        }

        const result = await donorService.createProfile(userId, fullName, bloodGroup, phoneNumber, address);
        res.status(200).json(result);

    } catch (error) {
        res.status(500).json({ message: 'Lỗi server: ' + error.message });
    }
};
const searchProfile = async (req, res) => {
    try {
        // Lấy tham số từ URL (ví dụ: ?bloodGroup=O+&address=HCM)
        const { bloodGroup, address } = req.query;

        const donors = await donorService.searchDonors(bloodGroup, address);
        
        res.status(200).json({
            message: 'Tìm kiếm thành công!',
            total: donors.length,
            data: donors
        });
    } catch (error) {
        res.status(500).json({ message: 'Lỗi server: ' + error.message });
    }
};
const getMyProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const profile = await donorService.getProfile(userId);
        
        if (profile) {
            res.status(200).json({ data: profile });
        } else {
            res.status(404).json({ message: 'Chưa có hồ sơ' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// Cập nhật lại dòng export
module.exports = { addOrUpdateProfile, searchProfile,getMyProfile };
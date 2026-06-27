const db = require('../../config/db');

const createProfile = async (userId, fullName, bloodGroup, phoneNumber, address) => {
    // Kiểm tra xem user này đã có hồ sơ chưa
    const [existing] = await db.execute('SELECT * FROM donor_profiles WHERE user_id = ?', [userId]);
    
    if (existing.length > 0) {
        // Nếu có rồi thì Cập nhật (Update)
        await db.execute(
            'UPDATE donor_profiles SET full_name=?, blood_group=?, phone_number=?, address=? WHERE user_id=?',
            [fullName, bloodGroup, phoneNumber, address, userId]
        );
        return { message: 'Cập nhật hồ sơ thành công!' };
    } else {
        // Nếu chưa có thì Tạo mới (Insert)
        await db.execute(
            'INSERT INTO donor_profiles (user_id, full_name, blood_group, phone_number, address) VALUES (?, ?, ?, ?, ?)',
            [userId, fullName, bloodGroup, phoneNumber, address]
        );
        return { message: 'Tạo hồ sơ hiến máu thành công!' };
    }
};
const searchDonors = async (bloodGroup, address) => {
    // Mặc định chỉ tìm những người đang rảnh (is_available = TRUE)
    let query = 'SELECT full_name, blood_group, phone_number, address FROM donor_profiles WHERE is_available = TRUE';
    const params = [];

    // Nếu người dùng có chọn Nhóm máu để lọc
    if (bloodGroup) {
        query += ' AND blood_group = ?';
        params.push(bloodGroup);
    }
    
    // Nếu người dùng có nhập khu vực (Dùng LIKE để tìm kiếm gần đúng)
    if (address) {
        query += ' AND address LIKE ?';
        params.push(`%${address}%`);
    }

    const [results] = await db.execute(query, params);
    return results;
};
const getProfile = async (userId) => {
    const [rows] = await db.execute('SELECT * FROM donor_profiles WHERE user_id = ?', [userId]);
    return rows[0]; // Trả về thông tin hồ sơ nếu có
};
// Cập nhật lại dòng export
module.exports = { createProfile, searchDonors,getProfile };
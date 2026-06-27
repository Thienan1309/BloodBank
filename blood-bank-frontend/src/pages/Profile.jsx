import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2'; // Thêm dòng import này

const Profile = () => {
  const [fullName, setFullName] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMyProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:5000/api/donors/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.data.data) {
          const { full_name, blood_group, phone_number, address } = response.data.data;
          setFullName(full_name);
          setBloodGroup(blood_group);
          setPhoneNumber(phone_number);
          setAddress(address);
        }
      } catch (error) {
        console.log('Chưa có hồ sơ hoặc lỗi kết nối');
      }
    };
    fetchMyProfile();
  }, []);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/donors/profile', 
        { fullName, bloodGroup, phoneNumber, address },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      // Giao diện Popup Thành công mới
      Swal.fire({
        title: 'Thành công!',
        text: 'Hồ sơ của bạn đã được đồng bộ an toàn.',
        icon: 'success',
        confirmButtonText: 'Tuyệt vời',
        confirmButtonColor: '#0d6efd',
        customClass: {
          popup: 'glass-card border-0' // Dùng lại class CSS bo góc của chúng ta
        }
      });

    } catch (error) {
      // Giao diện Popup Thất bại mới
      Swal.fire({
        title: 'Đã xảy ra lỗi!',
        text: error.response?.data?.message || 'Không thể kết nối server',
        icon: 'error',
        confirmButtonText: 'Đóng',
        confirmButtonColor: '#dc3545'
      });

      if (error.response?.status === 401 || error.response?.status === 403) {
        navigate('/login');
      }
    }
  };

  return (
    <div className="min-vh-100 pb-5">
      {/* Thanh Điều Hướng */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3 mb-5">
        <div className="container">
          <span className="navbar-brand d-flex align-items-center fw-bolder text-danger" style={{ cursor: 'pointer' }} onClick={() => navigate('/home')}>
            <i className="bi bi-droplet-fill fs-3 me-2"></i> LifeFlow
          </span>
          <button className="btn btn-light btn-custom text-secondary fw-semibold border-0" onClick={() => navigate('/home')}>
            <i className="bi bi-arrow-left me-2"></i> Quay lại
          </button>
        </div>
      </nav>

      <div className="container d-flex justify-content-center">
        <div className="w-100" style={{ maxWidth: '650px' }}>
          
          <div className="glass-card bg-white p-4 p-md-5 border-0">
            {/* Header của Form */}
            <div className="text-center mb-5">
              <div className="d-inline-flex justify-content-center align-items-center rounded-circle bg-primary bg-opacity-10 text-primary mb-3" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-person-vcard-fill" style={{ fontSize: '2.5rem' }}></i>
              </div>
              <h3 className="fw-bolder text-dark mb-1">Hồ Sơ Tình Nguyện Viên</h3>
              <p className="text-muted small">Thông tin của bạn sẽ được bảo mật và chỉ trích xuất khi hệ thống có yêu cầu tìm nhóm máu phù hợp khẩn cấp.</p>
            </div>

            <form onSubmit={handleSaveProfile}>
            <div className="mb-4">
              <label className="form-label fw-semibold text-secondary">Họ và tên của bạn</label>
              <div className="input-group">
                <span className="input-group-text bg-white text-muted border-end-0"><i className="bi bi-person"></i></span>
                <input 
                  type="text" 
                  className="form-control border-start-0 ps-0 fw-medium" 
                  placeholder="Nhập đầy đủ họ và tên"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="row g-4 mb-4">
              <div className="col-md-6">
                <label className="form-label fw-semibold text-secondary">Nhóm máu của bạn</label>
                <div className="input-group">
                  <span className="input-group-text bg-white text-danger border-end-0"><i className="bi bi-droplet-fill"></i></span>
                  <select 
                    className="form-select border-start-0 ps-0 fw-bold" 
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                  >
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold text-secondary">Số điện thoại liên lạc</label>
                <div className="input-group">
                  <span className="input-group-text bg-white text-muted border-end-0"><i className="bi bi-telephone"></i></span>
                  <input 
                    type="tel" 
                    className="form-control border-start-0 ps-0 fw-medium" 
                    placeholder="Số điện thoại nhận cuộc gọi khẩn"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold text-secondary">Khu vực / Địa chỉ sinh sống</label>
              <div className="input-group">
                <span className="input-group-text bg-white text-muted border-end-0 align-items-start pt-3"><i className="bi bi-geo-alt"></i></span>
                <textarea 
                  className="form-control border-start-0 ps-0" 
                  rows="3"
                  placeholder="Nhập chi tiết khu vực (VD: Quận Ngũ Hành Sơn, Đà Nẵng)"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                ></textarea>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-custom w-100 py-3 fw-bold mt-2 shadow-sm border-0" style={{ background: 'linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%)' }}>
              <i className="bi bi-cloud-arrow-up-fill me-2"></i> ĐỒNG BỘ & LƯU HỒ SƠ
            </button>
          </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
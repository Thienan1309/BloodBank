import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <div className="min-vh-100 pb-5">
      {/* Thanh Điều Hướng (Navbar) chuyên nghiệp */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3 mb-5">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center fw-bolder text-danger" href="/home">
            <i className="bi bi-droplet-fill fs-3 me-2"></i> LifeFlow
          </a>
          <button className="btn btn-light rounded-circle p-2" onClick={handleLogout} title="Đăng xuất">
            <i className="bi bi-box-arrow-right fs-5 text-dark"></i>
          </button>
        </div>
      </nav>

      <div className="container">
        {/* Lời chào */}
        <div className="row mb-5">
          <div className="col-12">
            <h2 className="fw-bolder text-dark">Bảng Điều Khiển Khẩn Cấp</h2>
            <p className="text-muted fs-5">Lựa chọn tác vụ bạn cần thực hiện ngay lúc này.</p>
          </div>
        </div>

        {/* Cụm 2 nút chức năng lớn */}
        <div className="row g-4 justify-content-center">
          
          {/* Nút Tìm Kiếm */}
          <div className="col-md-6 col-lg-5">
            <div className="glass-card h-100 p-5 text-center" style={{ cursor: 'pointer' }} onClick={() => navigate('/search')}>
              <div className="d-inline-flex justify-content-center align-items-center rounded-circle bg-danger bg-opacity-10 mb-4" style={{ width: '100px', height: '100px' }}>
                <i className="bi bi-search text-danger" style={{ fontSize: '3rem' }}></i>
              </div>
              <h3 className="fw-bold text-dark mb-3">TÌM NGƯỜI HIẾN MÁU</h3>
              <p className="text-muted px-3 mb-4">
                Tìm kiếm và trích xuất thông tin liên hệ của những người hiến máu phù hợp gần bạn nhất.
              </p>
              <button className="btn btn-outline-danger btn-custom w-100">
                TÌM KIẾM NGAY <i className="bi bi-chevron-right ms-1"></i>
              </button>
            </div>
          </div>

          {/* Nút Hồ Sơ */}
          <div className="col-md-6 col-lg-5">
            <div className="glass-card h-100 p-5 text-center" style={{ cursor: 'pointer' }} onClick={() => navigate('/profile')}>
              <div className="d-inline-flex justify-content-center align-items-center rounded-circle bg-primary bg-opacity-10 mb-4" style={{ width: '100px', height: '100px' }}>
                <i className="bi bi-person-lines-fill text-primary" style={{ fontSize: '3rem' }}></i>
              </div>
              <h3 className="fw-bold text-dark mb-3">CẬP NHẬT HỒ SƠ</h3>
              <p className="text-muted px-3 mb-4">
                Đăng ký nhóm máu, cập nhật địa chỉ và thay đổi trạng thái sẵn sàng hiến máu của bạn.
              </p>
              <button className="btn btn-outline-primary btn-custom w-100">
                VÀO HỒ SƠ <i className="bi bi-chevron-right ms-1"></i>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
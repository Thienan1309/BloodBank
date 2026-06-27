import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      const { token, user } = response.data.data;
      localStorage.setItem('token', token);
      localStorage.setItem('userRole', user.role);
      navigate('/home'); 
    } catch (error) {
      setErrorMessage(error.response?.data?.message || 'Không thể kết nối đến Server!');
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex p-0">
      {/* Cột trái: Bảng chào mừng (chỉ hiện trên màn hình lớn) */}
      <div className="col-lg-6 bg-gradient-danger d-none d-lg-flex flex-column justify-content-center align-items-center text-white p-5">
        <i className="bi bi-droplet-fill mb-4" style={{ fontSize: '5rem' }}></i>
        <h1 className="fw-bolder mb-3">LifeFlow Blood Bank</h1>
        <p className="fs-5 text-center px-5 opacity-75">
          "Giọt máu cho đi, cuộc đời ở lại." <br/> 
          Hệ thống điều phối máu khẩn cấp, kết nối người hiến và người nhận trong thời gian thực.
        </p>
      </div>

      {/* Cột phải: Form đăng nhập */}
      <div className="col-lg-6 col-12 d-flex justify-content-center align-items-center bg-white">
        <div className="w-100 p-4" style={{ maxWidth: '450px' }}>
          <div className="text-center mb-5 d-lg-none">
            <i className="bi bi-droplet-fill text-danger fs-1"></i>
            <h2 className="fw-bolder text-dark">LifeFlow</h2>
          </div>
          
          <h2 className="fw-bold text-dark mb-2">Đăng Nhập</h2>
          <p className="text-muted mb-4">Vui lòng nhập thông tin để truy cập hệ thống.</p>

          {errorMessage && (
            <div className="alert alert-danger border-0 text-center" style={{ borderRadius: '10px' }} role="alert">
              <i className="bi bi-exclamation-triangle-fill me-2"></i> {errorMessage}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="form-label fw-semibold">Địa chỉ Email</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0 text-muted"><i className="bi bi-envelope"></i></span>
                <input 
                  type="email" 
                  className="form-control border-start-0 ps-0" 
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>
            
            <div className="mb-4">
              <label className="form-label fw-semibold">Mật khẩu</label>
              <div className="input-group">
                <span className="input-group-text bg-white border-end-0 text-muted"><i className="bi bi-lock"></i></span>
                <input 
                  type="password" 
                  className="form-control border-start-0 ps-0" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            </div>
            
            <button type="submit" className="btn btn-danger btn-custom w-100 mb-3 shadow-sm">
              ĐĂNG NHẬP <i className="bi bi-arrow-right ms-2"></i>
            </button>
          </form>
          
          <div className="text-center mt-4">
            <span className="text-muted">Chưa có tài khoản? </span>
            <a href="/register" className="text-danger fw-semibold text-decoration-none">Tạo tài khoản mới</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
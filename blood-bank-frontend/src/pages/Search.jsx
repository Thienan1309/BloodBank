import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Search = () => {
  const [bloodGroup, setBloodGroup] = useState('');
  const [address, setAddress] = useState('');
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/donors/search', {
        params: { 
          bloodGroup: bloodGroup === 'Tất cả' ? '' : bloodGroup, 
          address 
        },
        headers: { Authorization: `Bearer ${token}` }
      });
      setResults(response.data.data);
      setHasSearched(true);
    } catch (error) {
      alert('Lỗi tìm kiếm: ' + (error.response?.data?.message || 'Không thể kết nối server'));
      if (error.response?.status === 401 || error.response?.status === 403) {
        navigate('/login');
      }
    }
  };

  return (
    <div className="min-vh-100 pb-5">
      {/* Thanh Điều Hướng */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm py-3 mb-4">
        <div className="container">
          <span className="navbar-brand d-flex align-items-center fw-bolder text-danger" style={{ cursor: 'pointer' }} onClick={() => navigate('/home')}>
            <i className="bi bi-droplet-fill fs-3 me-2"></i> LifeFlow
          </span>
          <button className="btn btn-light btn-custom text-secondary fw-semibold border-0" onClick={() => navigate('/home')}>
            <i className="bi bi-house-door me-2"></i> Trang chủ
          </button>
        </div>
      </nav>

      <div className="container">
        <div className="row mb-4">
          <div className="col-12 text-center text-md-start">
            <h3 className="fw-bolder text-dark mb-1">Cổng Tìm Kiếm Người Hiến Máu</h3>
            <p className="text-muted">Nhập nhóm máu và khu vực để sàng lọc danh sách tình nguyện viên khẩn cấp.</p>
          </div>
        </div>

        {/* Bộ lọc Tìm Kiếm dạng Sleek Card */}
        <div className="glass-card p-4 mb-5 bg-white">
          <form onSubmit={handleSearch} className="row g-3 align-items-end">
            <div className="col-md-4">
              <label className="form-label fw-semibold text-secondary">Nhóm máu cần tìm</label>
              <div className="input-group">
                <span className="input-group-text bg-white text-danger border-end-0"><i className="bi bi-heart-pulse-fill"></i></span>
                <select 
                  className="form-select border-start-0 ps-0 fw-semibold" 
                  value={bloodGroup} 
                  onChange={(e) => setBloodGroup(e.target.value)}
                >
                  <option value="">Tất cả nhóm máu</option>
                  <option value="O+">Nhóm máu O+</option>
                  <option value="O-">Nhóm máu O-</option>
                  <option value="A+">Nhóm máu A+</option>
                  <option value="A-">Nhóm máu A-</option>
                  <option value="B+">Nhóm máu B+</option>
                  <option value="B-">Nhóm máu B-</option>
                  <option value="AB+">Nhóm máu AB+</option>
                  <option value="AB-">Nhóm máu AB-</option>
                </select>
              </div>
            </div>
            
            <div className="col-md-5">
              <label className="form-label fw-semibold text-secondary">Khu vực tìm kiếm</label>
              <div className="input-group">
                <span className="input-group-text bg-white text-muted border-end-0"><i className="bi bi-geo-alt"></i></span>
                <input 
                  type="text" 
                  className="form-control border-start-0 ps-0" 
                  placeholder="VD: Hải Châu, Ngũ Hành Sơn, Đà Nẵng..." 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
            </div>
            
            <div className="col-md-3">
              <button type="submit" className="btn btn-danger btn-custom bg-gradient-danger w-100 shadow-sm">
                <i className="bi bi-search me-2"></i> TRÍCH XUẤT DATA
              </button>
            </div>
          </form>
        </div>

        {/* Khu vực kết quả */}
        {hasSearched && (
          <div>
            <div className="d-flex align-items-center mb-4 border-start border-danger border-4 ps-3">
              <h5 className="m-0 fw-bold text-dark">
                Kết quả: Tìm thấy <span className="text-danger fs-4">{results.length}</span> người sẵn sàng hiến máu
              </h5>
            </div>
            
            <div className="row g-4">
              {results.map((donor, index) => (
                <div className="col-md-6 col-lg-4" key={index}>
                  <div className="glass-card bg-white overflow-hidden border-0 h-100 d-flex flex-column">
                    <div className="p-4 flex-grow-1">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div className="rounded-circle bg-danger bg-opacity-10 d-flex justify-content-center align-items-center text-danger fw-black fs-4" style={{ width: '50px', height: '50px', minWidth: '50px' }}>
                          {donor.blood_group}
                        </div>
                        <span className="badge bg-success-subtle text-success border border-success border-opacity-25 px-2 py-1 rounded-pill fw-semibold">
                          <i className="bi bi-check-circle-fill me-1"></i> Sẵn sàng
                        </span>
                      </div>
                      
                      <h5 className="fw-bold text-dark mb-3">{donor.full_name}</h5>
                      
                      <p className="text-muted small d-flex align-items-start mb-2">
                        <i className="bi bi-geo-alt-fill text-danger me-2 mt-1"></i>
                        <span>{donor.address}</span>
                      </p>

                      {/* Hiển thị số điện thoại trực tiếp trên thẻ */}
                      <p className="text-muted small d-flex align-items-center mb-0">
                        <i className="bi bi-telephone-fill text-danger me-2"></i>
                        <span className="fw-bold text-dark" style={{ fontSize: '1.05rem' }}>{donor.phone_number}</span>
                      </p>
                    </div>
                    
                    <div className="bg-light p-3 border-top d-grid">
                      <a href={`tel:${donor.phone_number}`} className="btn btn-outline-danger btn-custom py-2 fw-bold d-flex justify-content-center align-items-center">
                        <i className="bi bi-telephone-outbound-fill me-2"></i> GỌI: {donor.phone_number}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
              
              {results.length === 0 && (
                <div className="text-center w-100 mt-5 py-5">
                  <div className="text-muted mb-3" style={{ fontSize: '4rem' }}><i className="bi bi-heartbreak"></i></div>
                  <h5 className="fw-bold text-secondary">Không tìm thấy người hiến máu phù hợp</h5>
                  <p className="text-muted small">Vui lòng thử lại với một nhóm máu khác hoặc mở rộng phạm vi khu vực.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
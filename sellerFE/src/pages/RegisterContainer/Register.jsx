import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const [registerData, setRegisterData] = useState({ 
    username: '', 
    fullname: '', 
    password: '', 
    birthdate: '' 
  });

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    console.log('Register data:', registerData);
    
    // TODO: Kết nối API register sau
    alert('Chức năng đăng ký sẽ được kết nối API sau.');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-right">
          <form onSubmit={handleRegisterSubmit} className="auth-form">
            <h1>Create Admin Account</h1>
            
            <input 
              type="text" 
              placeholder="Username (5-50 ký tự)"
              value={registerData.username}
              onChange={(e) => setRegisterData({...registerData, username: e.target.value})}
              minLength="5"
              maxLength="50"
              required
            />
            
            <input 
              type="text" 
              placeholder="Họ và tên đầy đủ"
              value={registerData.fullname}
              onChange={(e) => setRegisterData({...registerData, fullname: e.target.value})}
              minLength="2"
              maxLength="100"
              required
            />
            
            <input 
              type="date" 
              placeholder="Ngày sinh"
              value={registerData.birthdate}
              onChange={(e) => setRegisterData({...registerData, birthdate: e.target.value})}
              required
            />
            
            <input 
              type="password" 
              placeholder="Password (8+ ký tự, có số và ký tự đặc biệt)"
              value={registerData.password}
              onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
              minLength="8"
              required
            />
            
            <button type="submit" className="auth-submit-btn">
              SIGN UP
            </button>
          </form>
        </div>
        
        <div className="auth-left">
          <h1>Welcome Back!</h1>
          <p>To keep connected with us please login with your personal info</p>
          <Link to="/login">
            <button className="auth-switch-btn">SIGN IN</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;

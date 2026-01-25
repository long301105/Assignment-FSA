import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const [registerData, setRegisterData] = useState({ name: '', email: '', password: '', phone: '' });
  const navigate = useNavigate();

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    console.log('Register data:', registerData);
    
    // TODO: Call API đăng ký
   
    alert('Vui lòng chờ cập nhật.');
    
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-right">
          <form onSubmit={handleRegisterSubmit} className="auth-form">
            <h1>Create Account</h1>
            
            <input 
              type="text" 
              placeholder="Name"
              value={registerData.name}
              onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
              required
            />
            
            <input 
              type="email" 
              placeholder="Email"
              value={registerData.email}
              onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
              required
            />
            
            <input 
              type="tel" 
              placeholder="Phone"
              value={registerData.phone}
              onChange={(e) => setRegisterData({...registerData, phone: e.target.value})}
              required
            />
            
            <input 
              type="password" 
              placeholder="Password"
              value={registerData.password}
              onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
              required
            />
            
            <button type="submit" className="auth-submit-btn">SIGN UP</button>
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

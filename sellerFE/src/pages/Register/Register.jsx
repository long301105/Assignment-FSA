import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const [registerData, setRegisterData] = useState({ name: '', email: '', password: '', phone: '' });

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    console.log('Register data:', registerData);
    // TODO: Add register logic with API
    alert('Đăng ký thành công! Vui lòng đăng nhập.');
    setRegisterData({ name: '', email: '', password: '', phone: '' });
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
          <p>Enter your personal details to use all of site features</p>
          <Link to="/login">
            <button className="auth-switch-btn">SIGN IN</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;

import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [loginData, setLoginData] = useState({ 
    username: '', 
    password: ''
  });

  // Xử lý đăng nhập Admin
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log('Login data:', loginData);
    
    // TODO: Kết nối API login sau
    alert('Chức năng đăng nhập sẽ được kết nối API sau.');
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-right">
          <form onSubmit={handleLoginSubmit} className="auth-form">
            <h1>Admin Sign In</h1>
            
            <input 
              type="text" 
              placeholder="Username"
              value={loginData.username}
              onChange={(e) => setLoginData({...loginData, username: e.target.value})}
              minLength="5"
              maxLength="50"
              required
            />
            
            <input 
              type="password" 
              placeholder="Password"
              value={loginData.password}
              onChange={(e) => setLoginData({...loginData, password: e.target.value})}
              required
            />
            
            <a href="#" className="forgot-link">Forget Your Password?</a>
            
            <button type="submit" className="auth-submit-btn">SIGN IN</button>
          </form>
        </div>

        <div className="auth-left">
          <h1>Hello, Friend!</h1>
          <p>Register with your personal details to use all of our site features</p>
          <Link to="/register">
            <button className="auth-switch-btn">
              SIGN UP
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

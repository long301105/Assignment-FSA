import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [loginData, setLoginData] = useState({ 
    email: '', 
    password: '',
    role: 'customer' // Default role: customer hoặc admin
  });
  const navigate = useNavigate();

  // Xử lý đăng nhập theo role
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log('Login data:', loginData);
    
    // TODO: Call API login với role

    alert('Vui lòng chờ cập nhật.');
    
 
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-right">
          <form onSubmit={handleLoginSubmit} className="auth-form">
            <h1>Sign In</h1>
            
            {/* Role Selector: Admin hoặc Customer */}
            <div className="role-selector">
              <label>
                <input
                  type="radio"
                  name="role"
                  value="customer"
                  checked={loginData.role === 'customer'}
                  onChange={(e) => setLoginData({...loginData, role: e.target.value})}
                />
                <span>Customer</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="role"
                  value="admin"
                  checked={loginData.role === 'admin'}
                  onChange={(e) => setLoginData({...loginData, role: e.target.value})}
                />
                <span>Admin</span>
              </label>
            </div>
            
            <input 
              type="email" 
              placeholder="Email"
              value={loginData.email}
              onChange={(e) => setLoginData({...loginData, email: e.target.value})}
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

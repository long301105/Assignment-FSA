import { useState } from 'react';
import './Login.css';

const Login = ({ onSwitchToRegister }) => {
  const [loginData, setLoginData] = useState({ email: '', password: '' });

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log('Login data:', loginData);
    // TODO: Add login logic with API
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-right">
          <form onSubmit={handleLoginSubmit} className="auth-form">
            <h1>Sign In</h1>
            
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
          <h1>Welcome Back!</h1>
          <p>Enter your personal details to use all of site features</p>
          <button 
            className="auth-switch-btn" 
            onClick={onSwitchToRegister}
          >
            SIGN UP
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;

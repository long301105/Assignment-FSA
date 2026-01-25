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

{/* Code from main branch - commented for reference:
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Auth.css';

const Login = () => {
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    const result = await login(loginData.email, loginData.password);
    
    if (result.success) {
      navigate('/home');
    } else {
      alert(result.message || 'Đăng nhập thất bại');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-left">
          <h1>Welcome Back!</h1>
          <p>Enter your personal details to use all of site features</p>
          <Link to="/register">
            <button className="auth-switch-btn">SIGN UP</button>
          </Link>
        </div>
        
        <div className="auth-right">
          <form onSubmit={handleLoginSubmit} className="auth-form">
            <h1>Sign In</h1>
*/}
            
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

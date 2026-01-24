// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import './style.css';

// const LoginRegister = () => {
//   const [isActive, setIsActive] = useState(false);
//   const [loginData, setLoginData] = useState({ email: '', password: '' });
//   const [registerData, setRegisterData] = useState({ name: '', email: '', password: '' });
//   const { login, register } = useAuth();
//   const navigate = useNavigate();

//   const handleLoginSubmit = async (e) => {
//     e.preventDefault();
//     const result = await login(loginData.email, loginData.password);
    
//     if (result.success) {
//       navigate('/home');
//     } else {
//       alert(result.message || 'Đăng nhập thất bại');
//     }
//   };

//   const handleRegisterSubmit = async (e) => {
//     e.preventDefault();
//     const result = await register(registerData.name, registerData.email, registerData.password);
    
//     if (result.success) {
//       alert('Đăng ký thành công! Vui lòng đăng nhập.');
//       setIsActive(false);
//       setRegisterData({ name: '', email: '', password: '' });
//     } else {
//       alert(result.message || 'Đăng ký thất bại');
//     }
//   };

//   return (
//     <div className={`container ${isActive ? 'active' : ''}`} id="container">
//       <div className="form-container sign-up">
//         <form onSubmit={handleRegisterSubmit}>
//           <h1>Tạo tài khoản</h1>
//           <input 
//             type="text" 
//             placeholder="Họ và tên"
//             value={registerData.name}
//             onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
//             required
//           />
//           <input 
//             type="email" 
//             placeholder="Email"
//             value={registerData.email}
//             onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
//             required
//           />
//           <input 
//             type="password" 
//             placeholder="Mật khẩu"
//             value={registerData.password}
//             onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
//             required
//           />
//           <button type="submit">Đăng ký</button>
//         </form>
//       </div>

//       <div className="form-container sign-in">
//         <form onSubmit={handleLoginSubmit}>
//           <h1>Đăng nhập</h1>
//           <input 
//             type="email" 
//             placeholder="Email"
//             value={loginData.email}
//             onChange={(e) => setLoginData({...loginData, email: e.target.value})}
//             required
//           />
//           <input 
//             type="password" 
//             placeholder="Mật khẩu"
//             value={loginData.password}
//             onChange={(e) => setLoginData({...loginData, password: e.target.value})}
//             required
//           />
//           <a href="#">Quên mật khẩu?</a>
//           <button type="submit">Đăng nhập</button>
//         </form>
//       </div>

//       <div className="toggle-container">
//         <div className="toggle">
//           <div className="toggle-panel toggle-left">
//             <h1>Chào mừng trở lại!</h1>
//             <p>Nhập thông tin cá nhân của bạn để sử dụng tất cả các tính năng của trang web</p>
//             <button className="hidden" onClick={() => setIsActive(false)} id="login">
//               Đăng nhập
//             </button>
//           </div>
//           <div className="toggle-panel toggle-right">
//             <h1>Xin chào!</h1>
//             <p>Đăng ký với thông tin cá nhân của bạn để sử dụng tất cả các tính năng của trang web</p>
//             <button className="hidden" onClick={() => setIsActive(true)} id="register">
//               Đăng ký
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginRegister;

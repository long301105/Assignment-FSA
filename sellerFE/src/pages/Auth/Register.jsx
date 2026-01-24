// import { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import './Auth.css';

// const Register = () => {
//   const [registerData, setRegisterData] = useState({ name: '', email: '', password: '', phone: '' });
//   const { register } = useAuth();
//   const navigate = useNavigate();

//   const handleRegisterSubmit = async (e) => {
//     e.preventDefault();
//     const result = await register(registerData.name, registerData.email, registerData.password, registerData.phone);
    
//     if (result.success) {
//       alert('Đăng ký thành công! Vui lòng đăng nhập.');
//       navigate('/login');
//       setRegisterData({ name: '', email: '', password: '', phone: '' });
//     } else {
//       alert(result.message || 'Đăng ký thất bại');
//     }
//   };

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         <div className="auth-right">
//           <form onSubmit={handleRegisterSubmit} className="auth-form">
//             <h1>Create Account</h1>
            
//             <input 
//               type="text" 
//               placeholder="Name"
//               value={registerData.name}
//               onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
//               required
//             />
            
//             <input 
//               type="email" 
//               placeholder="Email"
//               value={registerData.email}
//               onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
//               required
//             />
            
//             <input 
//               type="tel" 
//               placeholder="Phone"
//               value={registerData.phone}
//               onChange={(e) => setRegisterData({...registerData, phone: e.target.value})}
//               required
//             />
            
//             <input 
//               type="password" 
//               placeholder="Password"
//               value={registerData.password}
//               onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
//               required
//             />
            
//             <button type="submit" className="auth-submit-btn">SIGN UP</button>
//           </form>
//         </div>
        
//         <div className="auth-left">
//           <h1>Welcome Back!</h1>
//           <p>Enter your personal details to use all of site features</p>
//           <Link to="/login">
//             <button className="auth-switch-btn">SIGN IN</button>
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;

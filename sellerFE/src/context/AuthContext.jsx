// import { createContext, useState, useContext, useEffect } from 'react';

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [token, setToken] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Kiểm tra token trong localStorage khi app load
//     const storedToken = localStorage.getItem('userToken');
//     const storedUser = localStorage.getItem('user');
    
//     if (storedToken && storedUser) {
//       setToken(storedToken);
//       setUser(JSON.parse(storedUser));
//     }
//     setLoading(false);
//   }, []);

//   const login = async (email, password) => {
//     try {
//       const response = await fetch('http://localhost:8080/api/auth/login', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ email, password })
//       });

//       if (response.ok) {
//         const data = await response.json();
        
//         // Lưu vào localStorage
//         localStorage.setItem('userToken', data.token);
//         localStorage.setItem('user', JSON.stringify(data.user));
        
//         // Cập nhật state
//         setToken(data.token);
//         setUser(data.user);
        
//         return { success: true };
//       } else {
//         return { success: false, message: 'Đăng nhập thất bại' };
//       }
//     } catch (error) {
//       console.error('Login error:', error);
//       return { success: false, message: 'Có lỗi xảy ra' };
//     }
//   };

//   const register = async (name, email, password, phone) => {
//     try {
//       const response = await fetch('http://localhost:8080/api/auth/register', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ name, email, password, phone })
//       });

//       if (response.ok) {
//         return { success: true };
//       } else {
//         return { success: false, message: 'Đăng ký thất bại' };
//       }
//     } catch (error) {
//       console.error('Register error:', error);
//       return { success: false, message: 'Có lỗi xảy ra' };
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('userToken');
//     localStorage.removeItem('user');
//     setToken(null);
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error('useAuth must be used within AuthProvider');
//   }
//   return context;
// };

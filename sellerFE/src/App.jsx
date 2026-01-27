import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/HomeContainer/Home';
import AdminLayout from './pages/AdminContainer/AdminLayout';
import AdminProducts from './pages/AdminContainer/AdminProduct';
import Login from './pages/LoginContainer/Login';
import Register from './pages/RegisterContainer/Register';
import AdminCategory from './pages/AdminContainer/AdminCategory';
import ProductDetail from './pages/ProductDetail/ProductDetail';

function App() {
  return (
    // <AuthProvider>
      <Router>
        <Routes>
          {/* Redirect root to login */}
          <Route path="/" element={<Home/>} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
            <Route path="/admin" element={<AdminLayout/>} >
             <Route path="/admin/product" element={<AdminProducts />} />
             <Route path="/admin/category" element={<AdminCategory />} />
            </Route>
            
          
          {/* Login page */}
          {/* <Route path="/login" element={<Login />} /> */}
          
          {/* Register page */}
          {/* <Route path="/register" element={<Register />} /> */}
          
          {/* Protected Home page */}
          {/* <Route 
            path="/home" 
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } 
          /> */}
          
          {/* Catch all - redirect to login */}
          {/* <Route path="*" element={<Navigate to="/login" replace />} /> */}
        </Routes>
      </Router>
    // </AuthProvider>
  );
}

export default App;

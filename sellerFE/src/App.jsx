import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/HomeContainer/Home';
import AdminLayout from './pages/AdminContainer/AdminLayout';
import AdminProducts from './pages/AdminContainer/AdminProduct';
import Login from './pages/LoginContainer/Login';
import Register from './pages/RegisterContainer/Register';
import AdminCategory from './pages/AdminContainer/AdminCategory';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import SearchResult from './pages/HomeContainer/sections/SearchResult';
import SearchLayout from './components/Layout/Home/HeaderContainer';
import ProtectedRoute from './components/Sercurity/ProtectedRoute';
import CategoryPage from './pages/HomeContainer/sections/CategoryPage';


function App() {
  return (
    <Router>
      {/* Header luôn hiển thị ở mọi trang */}
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/product/:id" element={<SearchLayout><ProductDetail /></SearchLayout>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         <Route 
          path="/search"element={<SearchLayout><SearchResult /></SearchLayout>} />
          <Route path="/category/:id" element={<SearchLayout><CategoryPage/></SearchLayout>}/>
          
        <Route path="/admin" element={  <ProtectedRoute><AdminLayout/></ProtectedRoute>} >
          <Route path="product" element={<AdminProducts />} />
          <Route path="category" element={<AdminCategory />} />
        </Route>
      </Routes>
      
    </Router>
  );
}

export default App;

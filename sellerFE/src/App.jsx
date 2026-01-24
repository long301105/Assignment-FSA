import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/HomeContainer/Home';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
 
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}
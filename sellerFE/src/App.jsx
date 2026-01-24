import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/HomeContainer/Home';


function App() {
  return (
    // <AuthProvider>
      <Router>
        <Routes>
          {/* Redirect root to login */}
          <Route path="/" element={<Home/>} />
          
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

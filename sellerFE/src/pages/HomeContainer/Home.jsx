
// import { useAuth } from '../../context/AuthContext';

import LayoutTop from "../../components/Layout/Home/LayoutTop"
import HomeContent from '../../components/Layout/Home/HomeContent'

const Home = () => {
  // const { user, logout } = useAuth();
  // const navigate = useNavigate();

  // const handleLogout = () => {
  //   if (window.confirm('Bạn có chắc muốn đăng xuất?')) {
  //     logout();
  //     navigate('/login');
  //   }
  // };

  return (
    <>

      
      <LayoutTop />
      <HomeContent />
    </>
  )
}

export default Home

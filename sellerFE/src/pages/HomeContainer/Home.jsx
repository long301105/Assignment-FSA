import LayoutTop from "../../components/Layout/Home/LayoutTop"
import HomeContent from '../../components/Layout/Home/HomeContent'

/* Code from main branch - commented for reference:
import { useAuth } from '../../context/AuthContext';

const Home = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('Bạn có chắc muốn đăng xuất?')) {
      logout();
      navigate('/login');
    }
  };

  return (
    <>
      <LayoutTop />
      <HomeContent />
    </>
  )
}
*/

const Home = ({ onLogout }) => {
  return (
    <>
      <LayoutTop onLogout={onLogout} />
      <HomeContent />
    </>
  )
}

export default Home

import LayoutTop from "../../components/Layout/Home/LayoutTop"
import HomeContent from '../../components/Layout/Home/HomeContent'

const Home = ({ onLogout }) => {
  return (
    <>
      <LayoutTop onLogout={onLogout} />
      <HomeContent />
    </>
  )
}

export default Home

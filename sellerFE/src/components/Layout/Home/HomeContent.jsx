import Category from '../../../pages/HomeContainer/sections/Category'
import ProductList from '../../../pages/HomeContainer/sections/ProductList'
import Footer from '../../../components/Layout/Home/Footer'
import Suggest from '../../../pages/HomeContainer/sections/Suggest'
const HomeContent = () => {
  
  return (
    <main className="max-w-[1200px] mx-auto px-2 py-6">
      <Category />
      <Suggest/>
      <ProductList />
      <Footer />
    </main>
  )
}

export default HomeContent

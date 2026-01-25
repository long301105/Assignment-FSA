import Category from '../../../pages/HomeContainer/sections/Category'
import ProductList from '../../../pages/HomeContainer/sections/ProductList'
import Footer from '../../../components/Layout/Home/Footer'
import Suggest from '../../../pages/HomeContainer/sections/Suggest'
const HomeContent = () => {
  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <Category />
      <Suggest/>
      <ProductList />
      <Footer />
    </main>
  )
}

export default HomeContent

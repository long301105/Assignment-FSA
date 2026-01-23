import Category from '../../../pages/HomeContainer/sections/Category'
import ProductList from '../../../pages/HomeContainer/sections/ProductList'
import Footer from '../../../components/Layout/Home/Footer'

const HomeContent = () => {
  return (
    <main className="max-w-7xl mx-auto px-6 py-16">
      <Category />
      <ProductList />
      <Footer />
    </main>
  )
}

export default HomeContent

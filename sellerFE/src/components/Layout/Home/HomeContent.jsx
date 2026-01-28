import { useNavigate } from "react-router-dom"
import Category from "../../../pages/HomeContainer/sections/Category"
import ProductList from "../../../pages/HomeContainer/sections/ProductList"
import Footer from "../../../components/Layout/Home/Footer"
import Suggest from "../../../pages/HomeContainer/sections/Suggest"

const HomeContent = () => {
  const navigate = useNavigate()

  const handleClickCategory = (category) => {
    console.log("CLICK:", category)
    navigate(`/category/${category.id}`)
  }

  return (
    <main className="max-w-[1200px] mx-auto px-2 py-6">
      <Category onSelectCategory={handleClickCategory} />
      <Suggest />

      {/* Home chỉ hiển thị ALL / SẢN PHẨM GỢI Ý */}
      <ProductList />
      <Footer />
    </main>
  )
}

export default HomeContent

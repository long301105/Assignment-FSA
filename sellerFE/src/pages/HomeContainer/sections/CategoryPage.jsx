import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { getCategoryById } from "../../../api/Category"
import Footer from "../../../components/Layout/Home/Footer"
import "./CategoryPage.css"

const CategoryPage = () => {
  const { id } = useParams()          // /category/:id
  const navigate = useNavigate()

  const [category, setCategory] = useState(null)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        console.log("FETCH CATEGORY ID:", id)

        const data = await getCategoryById(id)

        console.log("CATEGORY DATA:", data)

        setCategory(data)
        setProducts(data.products || [])
      } catch (err) {
        console.error("Lỗi lấy category:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchCategory()
  }, [id])

  if (loading) {
    return <div className="text-center py-10">Đang tải dữ liệu...</div>
  }

  if (!category) {
    return <div className="text-center py-10">Không tìm thấy danh mục</div>
  }

  return (
    <main className="max-w-[1200px] mx-auto px-2 py-6">
      {/* TITLE */}
      <h2 className="text-xl font-medium mb-4">
        Danh mục: <span className="text-red-500">{category.name}</span>
      </h2>

      {/* PRODUCT GRID */}
      {products.length === 0 ? (
        <div className="text-gray-500">Danh mục chưa có sản phẩm</div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <div className="product-image">
                <img
                  src={product.imageUrl}
                  alt={product.productName}
                />
              </div>

              <div className="product-info">
                <h3 className="product-title">
                  {product.productName}
                </h3>
                <div className="product-price">
                  {product.price?.toLocaleString()}₫
                </div>
                <div className="product-stock">
                  Còn {product.stockQuantity} sản phẩm
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Footer />
    </main>
  )
}

export default CategoryPage

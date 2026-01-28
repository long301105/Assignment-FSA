import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { getAllProducts } from "../../../api/Product" 
import "./ProductList.css"

const ITEMS_PER_PAGE = 48

const ProductList = () => {
  const [products, setProducts] = useState([]) // dữ liệu từ BE
  const [page, setPage] = useState(1)
  const navigate = useNavigate()

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE)
  const start = (page - 1) * ITEMS_PER_PAGE
  const list = products.slice(start, start + ITEMS_PER_PAGE)

  const getPages = (current, total) => {
    const pages = []
    const delta = 2
    const startPage = Math.max(2, current - delta)
    const endPage = Math.min(total - 1, current + delta)

    pages.push(1)
    if (startPage > 2) pages.push("...")

    for (let i = startPage; i <= endPage; i++) pages.push(i)

    if (endPage < total - 1) pages.push("...")
    if (total > 1) pages.push(total)

    return pages
  }

  /* ================= FETCH PRODUCTS ================= */
  const fetchProducts = async () => {
    try {
      const data = await getAllProducts()
      setProducts(data) // set dữ liệu thật
    } catch (err) {
      console.error("Lỗi tải sản phẩm:", err)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  /* ================= SCROLL WHEN PAGE CHANGES ================= */
  useEffect(() => {
    window.scrollTo({ top: 500, behavior: "smooth" })
  }, [page])

  return (
    <section className="product-section">
      <div className="product-container">

        {/* GRID */}
        <div className="product-grid">
          {list.map((product, i) => (
            <div
              key={product.id}
              className="product-card"
              
              onClick={() => navigate(`/product/${product.id}`)}
              
            >
              <div className="product-image-wrap">
                <div className="product-image">
                  <img
                    src={product.imageUrl || `https://picsum.photos/400/400?random=${start + i}`}
                    alt={product.productName}
                  />
                </div>
                {product.discount && <span className="product-badge">-{product.discount}%</span>}
              </div>

              <div className="product-info">
                <h3 className="product-title">{product.productName}</h3>
                <div className="product-price">{product.price?.toLocaleString()}₫</div>
                <div className="product-sold">Đã bán {product.stockQuantity}</div>
              </div>
            </div>
          ))}
        </div>

        {/* PAGINATION */}
        <div className="pagination">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="page-btn"
          >
            ‹
          </button>

          {getPages(page, totalPages).map((p, i) =>
            p === "..." ? (
              <span key={i} className="page-dots">…</span>
            ) : (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`page-btn ${p === page ? "active" : ""}`}
              >
                {p}
              </button>
            )
          )}

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="page-btn"
          >
            ›
          </button>
        </div>

      </div>
    </section>
  )
}

export default ProductList

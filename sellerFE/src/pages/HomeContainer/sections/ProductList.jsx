import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "./ProductList.css"

const ITEMS_PER_PAGE = 48

const ProductList = () => {
  const products = Array.from({ length: 200 })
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

  useEffect(() => {
    window.scrollTo({ top: 500, behavior: "smooth" })
  }, [page])

  return (
    <section className="product-section">
      <div className="product-container">

        {/* GRID */}
        <div className="product-grid">
          {list.map((_, i) => (
            <div 
              key={i} 
              className="product-card"
              onClick={() => navigate(`/product/${start + i + 1}`)}
            >

              <div className="product-image-wrap">
                <div className="product-image">
                  <img
                    src={`https://picsum.photos/400/400?random=${start + i}`}
                    alt=""
                  />
                </div>
                <span className="product-badge">-20%</span>
              </div>

              <div className="product-info">
                <h3 className="product-title">
                  Dép bánh mì YZ cao cấp mẫu {start + i + 1}
                </h3>

                <div className="product-price">71.200₫</div>
                <div className="product-sold">Đã bán 371</div>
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

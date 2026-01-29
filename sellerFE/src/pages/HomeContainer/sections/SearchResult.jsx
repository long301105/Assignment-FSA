import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { searchProductsByCategory } from "../../../api/Product";
import "./SearchResult.css"; 

const ITEMS_PER_PAGE = 40; // Shopee thường hiện khoảng 40-50 sản phẩm

const SearchResult = () => {
  const location = useLocation();
  const [sort, setSort] = useState("");
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const queryParams = new URLSearchParams(location.search);
  const keyword = queryParams.get("keyword");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const result = await searchProductsByCategory(keyword);
        setProducts(result || []);
        setPage(1);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (keyword) fetchProducts();
  }, [keyword]);

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const start = (page - 1) * ITEMS_PER_PAGE;
//   const list = products.slice(start, start + ITEMS_PER_PAGE);
  

  const getPages = (current, total) => {
    const pages = [];
    const delta = 2;
    const startPage = Math.max(2, current - delta);
    const endPage = Math.min(total - 1, current + delta);
    pages.push(1);
    if (startPage > 2) pages.push("...");
    for (let i = startPage; i <= endPage; i++) pages.push(i);
    if (endPage < total - 1) pages.push("...");
    if (total > 1) pages.push(total);
    return pages;
  };
  const sortedProducts = [...products].sort((a, b) => {
    if (sort === "asc") return a.price - b.price;   // Giá thấp → cao
    if (sort === "desc") return b.price - a.price;  // Giá cao → thấp
    return 0; // không sắp xếp
  });


  if (loading) return <div className="loading">Đang tải...</div>;

  return (
    <div className="search-page-container">
      <div className="search-inner-content">
        
        {/* SIDEBAR BỘ LỌC */}
        <aside className="search-sidebar">
          <h3 className="filter-title"><i className="fa fa-filter"></i> BỘ LỌC TÌM KIẾM</h3>
          <div className="filter-group">
            <h4>Nơi Bán</h4>
            <label> Hà Nội</label>
            <label> TP. Hồ Chí Minh</label>
            <label> Thái Nguyên</label>
          </div>
          <div className="filter-group">
            <h4>Đơn Vị Vận Chuyển</h4>
            <label>Hỏa Tốc</label>
            <label>Nhanh</label>
          </div>
          <button className="clear-filter-btn"onClick={() => navigate(`/`)}>Về Trang CHính</button>
        </aside>

        {/* NỘI DUNG CHÍNH */}
        <main className="search-main">
          <div className="search-result-header">
            <span className="search-hint">Kết quả tìm kiếm cho từ khoá '<strong>{keyword}</strong>'</span>
            
            {/* Thanh sắp xếp */}
            <div className="sort-bar">
              <span className="sort-label">Sắp xếp theo</span>
              <button className="sort-btn active">Liên Quan</button>
              <select
                value={sort}
                onChange={(e) => {
                    const value = e.target.value;
                    if (value === "asc" || value === "desc") setSort(value);
                    else setSort("");
                }}
                >
                <option value="">Giá</option>
                <option value="asc">Giá: Thấp đến Cao</option>
                <option value="desc">Giá: Cao đến Thấp</option>
                </select>
            </div>
          </div>

          {/* GRID SẢN PHẨM */}

            <div className="shopee-product-grid">
            {sortedProducts.slice(start, start + ITEMS_PER_PAGE).map((product, i) => (
                <div
                key={product.id}
                className="shopee-product-card"
                onClick={() => navigate(`/product/${product.id}`)}
                >
                <div className="product-img-box">
                    <img src={product.imageUrl || `https://picsum.photos/200/200?random=${i}`} alt="" />
                    {product.discount > 0 && <div className="discount-tag">-{product.discount}%</div>}
                </div>
                <div className="product-details">
                    <div className="product-name-shopee">{product.productName || product.name}</div>
                    <div className="product-price-row">
                    <span className="currency">₫</span>
                    <span className="price">{product.price?.toLocaleString()}</span>
                    </div>
                    <div className="product-footer-shopee">
                    <span className="location">TP. Hồ Chí Minh</span>
                    </div>
                </div>
                </div>
            ))}
            </div>

          

          {/* PHÂN TRANG */}
          {totalPages > 1 && (
            <div className="shopee-pagination">
              <button disabled={page === 1} onClick={() => setPage(page - 1)}>‹</button>
              {getPages(page, totalPages).map((p, i) => (
                <button 
                  key={i} 
                  className={p === page ? "active" : ""} 
                  onClick={() => typeof p === 'number' && setPage(p)}
                >
                  {p}
                </button>
              ))}
              <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>›</button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default SearchResult;
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getProductById } from '../../api/Product'; // API thật
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id); // dữ liệu thật từ BE
        setProduct(data);
      } catch (err) {
        setError('Không tìm thấy sản phẩm.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleQuantityChange = (type) => {
    if (!product) return;
    if (type === 'increase' && quantity < product.stockQuantity) {
      setQuantity(quantity + 1);
    } else if (type === 'decrease' && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;
    console.log('Thêm vào giỏ hàng:', { productId: product.id, name: product.productName, quantity });
    alert(`Chức năng thêm ${quantity} sản phẩm vào giỏ hàng sẽ được kết nối API sau.`);
  };

  const handleBuyNow = () => {
    if (!product) return;
    console.log('Mua ngay:', { productId: product.id, name: product.productName, quantity });
    alert(`Chức năng mua ngay ${quantity} sản phẩm sẽ được kết nối API sau.`);
  };

  if (loading) return <div>Đang tải sản phẩm...</div>;
  if (error) return <div>{error}</div>;
  if (!product) return null;

  return (
    <div className="product-detail-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <button onClick={() => navigate('/')} className="breadcrumb-link">
          Trang chủ
        </button>
        <span className="breadcrumb-separator">›</span>
        <span className="breadcrumb-current">{product.productName}</span>
      </div>

      <div className="product-detail-container">
        {/* Left: Images */}
        <div className="product-images">
          <div className="main-image">
            <img src={product.imageUrl} alt={product.productName} />
            {product.discount && <div className="discount-badge">-{product.discount}%</div>}
          </div>
          {/* Không có thumbnail nếu backend chỉ trả 1 ảnh */}
        </div>

        {/* Right: Product Info */}
        <div className="product-info-detail">
          <h1 className="product-name">{product.productName}</h1>

          <div className="product-meta">
            <div className="rating">
              <span className="rating-score">4.5</span>
              <span className="stars">★★★★★</span>
            </div>
            <span className="review-count">(125 đánh giá)</span>
            <span className="sold-info">Đã bán 371</span>
          </div>

          <div className="price-section">
            <div className="current-price">{product.price?.toLocaleString()}₫</div>
            <div className="discount-percent">20%</div>
          </div>

          <div className="product-options">
            <div className="option-row">
              <label>Số lượng:</label>
              <div className="quantity-selector">
                <button
                  className="qty-btn"
                  onClick={() => handleQuantityChange('decrease')}
                  disabled={quantity <= 1}
                >
                  -
                </button>
                <input type="number" value={quantity} readOnly className="qty-input" />
                <button
                  className="qty-btn"
                  onClick={() => handleQuantityChange('increase')}
                  disabled={quantity >= product.stockQuantity}
                >
                  +
                </button>
              </div>
              <span className="stock-info">{product.stockQuantity} sản phẩm có sẵn</span>
            </div>
          </div>

          <div className="action-buttons">
            <button className="btn-add-cart" onClick={handleAddToCart}>
              🛒 Thêm vào giỏ hàng
            </button>
            <button className="btn-buy-now" onClick={handleBuyNow}>
              Mua ngay
            </button>
          </div>

          <div className="product-guarantee">
            <div className="guarantee-item">Đổi trả miễn phí trong 7 ngày</div>
            <div className="guarantee-item">Bảo hành chính hãng 6 tháng</div>
            <div className="guarantee-item">Giao hàng nhanh toàn quốc</div>
          </div>

          {/* Product Description */}
          {product.description && (
            <div className="product-description-section">
              <h2 className="section-title">Mô tả sản phẩm</h2>
              <div className="description-content">
                {product.description.split('\n').map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

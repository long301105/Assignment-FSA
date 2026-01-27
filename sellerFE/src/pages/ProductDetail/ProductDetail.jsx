import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  // Mock data - sau này sẽ gọi API
  const product = {
    id: id,
    name: `Dép bánh mì YZ cao cấp mẫu ${id}`,
    price: 71200,
    originalPrice: 89000,
    discount: 20,
    sold: 371,
    rating: 4.5,
    reviews: 125,
    stock: 999,
    description: `
      Dép bánh mì YZ cao cấp mẫu ${id} với thiết kế hiện đại, chất liệu bền đẹp.
      
      ✨ Đặc điểm nổi bật:
      • Chất liệu cao su tự nhiên, êm ái
      • Thiết kế chống trượt an toàn
      • Đế bền bỉ, độ bám cao
      • Thời gian sử dụng lâu dài
      
      📦 Thông tin sản phẩm:
      • Xuất xứ: Việt Nam
      • Bảo hành: 6 tháng
      • Đổi trả: Trong vòng 7 ngày
    `,
    images: [
      `https://picsum.photos/600/600?random=${id}`,
      `https://picsum.photos/600/600?random=${id}1`,
      `https://picsum.photos/600/600?random=${id}2`,
      `https://picsum.photos/600/600?random=${id}3`,
    ]
  };

  const handleQuantityChange = (type) => {
    if (type === 'increase' && quantity < product.stock) {
      setQuantity(quantity + 1);
    } else if (type === 'decrease' && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    console.log('Thêm vào giỏ hàng:', { productId: id, quantity });
    // TODO: Kết nối API thêm vào giỏ hàng sau
    alert(`Chức năng thêm ${quantity} sản phẩm vào giỏ hàng sẽ được kết nối API sau.`);
  };

  const handleBuyNow = () => {
    console.log('Mua ngay:', { productId: id, quantity });
    // TODO: Kết nối API mua hàng sau
    alert(`Chức năng mua ngay ${quantity} sản phẩm sẽ được kết nối API sau.`);
  };

  return (
    <div className="product-detail-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <button onClick={() => navigate('/')} className="breadcrumb-link">
          Trang chủ
        </button>
        <span className="breadcrumb-separator">›</span>
        <span className="breadcrumb-current">{product.name}</span>
      </div>

      <div className="product-detail-container">
        {/* Left: Images */}
        <div className="product-images">
          <div className="main-image">
            <img src={product.images[selectedImage]} alt={product.name} />
            <div className="discount-badge">-{product.discount}%</div>
          </div>
          
          <div className="thumbnail-images">
            {product.images.map((img, index) => (
              <div
                key={index}
                className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                onClick={() => setSelectedImage(index)}
              >
                <img src={img} alt={`Ảnh ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="product-info-detail">
          <h1 className="product-name">{product.name}</h1>
          
          <div className="product-meta">
            <div className="rating">
              <span className="rating-score">{product.rating}</span>
              <span className="stars">★★★★★</span>
              <span className="review-count">({product.reviews} đánh giá)</span>
            </div>
            <div className="sold-info">
              <span>Đã bán {product.sold}</span>
            </div>
          </div>

          <div className="price-section">
            <div className="current-price">{product.price.toLocaleString('vi-VN')}₫</div>
            <div className="original-price">{product.originalPrice.toLocaleString('vi-VN')}₫</div>
            <div className="discount-percent">-{product.discount}%</div>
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
                <input 
                  type="number" 
                  value={quantity} 
                  readOnly
                  className="qty-input"
                />
                <button 
                  className="qty-btn" 
                  onClick={() => handleQuantityChange('increase')}
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>
              <span className="stock-info">{product.stock} sản phẩm có sẵn</span>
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
            <div className="guarantee-item">
              <span className="icon">✓</span>
              <span>Đổi trả miễn phí trong 7 ngày</span>
            </div>
            <div className="guarantee-item">
              <span className="icon">✓</span>
              <span>Bảo hành chính hãng 6 tháng</span>
            </div>
            <div className="guarantee-item">
              <span className="icon">✓</span>
              <span>Giao hàng nhanh toàn quốc</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div className="product-description-section">
        <h2 className="section-title">Mô tả sản phẩm</h2>
        <div className="description-content">
          {product.description.split('\n').map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>

      {/* Related Products */}
      <div className="related-products-section">
        <h2 className="section-title">Sản phẩm tương tự</h2>
        <div className="related-products-grid">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div 
              key={item} 
              className="related-product-card"
              onClick={() => navigate(`/product/${parseInt(id) + item}`)}
            >
              <div className="related-product-image">
                <img 
                  src={`https://picsum.photos/300/300?random=${parseInt(id) + item}`} 
                  alt="Related" 
                />
                <span className="related-badge">-20%</span>
              </div>
              <h3 className="related-product-name">
                Dép bánh mì YZ cao cấp mẫu {parseInt(id) + item}
              </h3>
              <div className="related-product-price">71.200₫</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

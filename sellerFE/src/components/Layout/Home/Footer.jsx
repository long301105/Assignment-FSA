import "./Footer.css"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-column">
          <h4>CHĂM SÓC KHÁCH HÀNG</h4>
          <ul>
            <li>Trung tâm trợ giúp</li>
            <li>Hướng dẫn mua hàng</li>
            <li>Thanh toán</li>
            <li>Vận chuyển</li>
            <li>Trả hàng & Hoàn tiền</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>VỀ SMALL STORE</h4>
          <ul>
            <li>Giới thiệu</li>
            <li>Tuyển dụng</li>
            <li>Điều khoản</li>
            <li>Chính sách bảo mật</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>LIÊN HỆ</h4>
          <ul>
            <li>Email: support@store.com</li>
            <li>Hotline: 0909 000 000</li>
            <li>Địa chỉ: Đà Nẵng</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Small Store. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer

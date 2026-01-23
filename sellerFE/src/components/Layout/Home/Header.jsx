import Container from "../../Layout/Home/Container"
import "./header.css"

const Header = () => {
  return (
    <header className="main-header w-full">
      <Container className="flex items-center justify-between h-16">
        
        {/* LOGO */}
        <div className="flex items-center gap-2">
          <div className="logo-box">S</div>
          <span className="logo-text">Small Store</span>
        </div>

        {/* MENU */}
        <nav className="main-header__nav hidden md:flex">
          <a href="#">Trang chủ</a>
          <a href="#">Sản phẩm</a>
          <a href="#">Danh mục</a>
          <a href="#">Liên hệ</a>
          <a href="#">Tài khoản</a>
        </nav>

        {/* ACTION */}
        <div className="flex gap-4 text-white">
          <button>🔍</button>
          <button>🛒</button>
        </div>

      </Container>
    </header>
  )
}

export default Header

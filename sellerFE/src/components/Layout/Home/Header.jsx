import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Container from "../../Layout/Home/Container"
import "./header.css"

const Header = ({ products }) => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Hàm chuẩn hóa chuỗi: bỏ dấu, chuyển thường
  const normalizeText = (text) => {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""); // loại bỏ dấu
  };

  // Filter sản phẩm theo search
  const filteredProducts = products?.filter((p) =>
    normalizeText(p.name).includes(normalizeText(search))
  );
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
          <div className="search-bar">
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button onClick={() => console.log("Search:", filteredProducts)}>🔍</button>
          </div>
          <div className="header-actions">
            <button onClick={() => navigate("#")}>🛒</button>
          </div>
        </div>

      </Container>
    </header>
  )
}

export default Header

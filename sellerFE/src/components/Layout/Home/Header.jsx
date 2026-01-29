import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../../Layout/Home/Container"
import "./header.css"

const Header = ({ products }) => {
  const [search, setSearch] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));
  const role = user?.role;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user"); 
    navigate("/");
  };
  const handleSearch = () => {
  if (search.trim() !== "") {
      navigate(`/search?keyword=${encodeURIComponent(search)}`);
    }
  };

  const navigate = useNavigate(); 

  
  const normalizeText = (text) => {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""); 
  };

 
  const filteredProducts = products?.filter((p) =>
    normalizeText(p.name).includes(normalizeText(search))
  );
  return (
    <header className="shopee-header">

  
  <div className="header-top">
    <Container className="top-inner">
      <div className="top-left"> 
        
      </div>

    
      <div className="top-right">
        <a>Thông báo</a>
        <a>Hỗ trợ</a>
        {!role && (
          <>
            <a onClick={() => navigate("/register")} style={{ cursor: "pointer" }}>
              Đăng ký
            </a>

            <a onClick={() => navigate("/login")} style={{ cursor: "pointer" }}>
              Đăng nhập
            </a>
          </>
          
        )}
        {role && (
          <>
          <a onClick={() => navigate("/profile")} style={{ cursor: "pointer" }}>
            Hồ Sơ 
          </a>
          <a onClick={handleLogout} style={{ cursor: "pointer" }}>
          Đăng xuất
          </a>
          </>
        
        )}
      </div>
    </Container>
  </div>

  {/* ===== MAIN HEADER ===== */}
  <div className="header-main">
    <Container className="main-inner">
      <div className="header-middle">

      {/* LOGO */}
      <div className="logo" onClick={() => navigate(`/`)} >
        <div className="logo-box" >S</div>
        <span>S Store </span>
      </div>

      {/* SEARCH */}
      <div className="search-wrapper">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Free bao ship 0Đ - Đăng ký ngay!"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={handleSearch}>🔍</button>
        </div>
        </div>

        {/* SEARCH SUGGEST */}
        <div className="search-suggest">
          <span>Áo khoác</span>
          <span>iPhone</span>
          <span>Giày sneaker</span>
          <span>Laptop</span>
          <span>Đồ gia dụng</span>
        </div>
      </div>

      {/* CART */}
      <div className="cart">
        🛒
      </div>

    </Container>
  </div>

</header>

  )
}

export default Header

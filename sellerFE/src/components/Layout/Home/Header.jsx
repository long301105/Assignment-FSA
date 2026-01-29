import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Badge, Button} from "antd"
import { ShoppingCartOutlined } from "@ant-design/icons"
import Container from "../../Layout/Home/Container"
import "./header.css"

const Header = ({ onOpenCart, cart  }) => {
  const navigate = useNavigate() 

  const [search, setSearch] = useState("")
  const user = JSON.parse(localStorage.getItem("user"))
  const role = user?.role
  

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/")
  }

  const handleSearch = () => {
    if (search.trim() !== "") {
      navigate(`/search?keyword=${encodeURIComponent(search)}`)
    }
  }

  
  const handleClickCategory = (category) => {
    console.log("CLICK CATEGORY:", category)
    navigate(`/category/${category.id}`)
  }

  const suggestCategories = [
    { id: 1, name: "Áo" },
    { id: 5, name: "Điện tử" },
    { id: 10, name: "Giày da" },
    { id: 6, name: "Đồ ăn" },
    { id: 8, name: "Đồ gia dụng" },
  ]

  return (
    <header className="shopee-header">
      {/* ===== TOP ===== */}
      <div className="header-top">
        <Container className="top-inner">
          <div className="top-left" />

          <div className="top-right">
            <a
              style={{ cursor: "pointer" }}
              onClick={() => navigate("https://www.facebook.com/")}
            >
              Hổ Trợ
            </a>
            {/* <a
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/notifications")}
            >
              Thông báo
            </a> */}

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
              <a onClick={handleLogout} style={{ cursor: "pointer" }}>
                Đăng xuất
              </a>
              <a onClick={() => navigate("/profile")} style={{ cursor: "pointer" }}>
                  Hồ Sơ Người Dùng
                </a>
                </>
            )}
          </div>
        </Container>
      </div>

      {/* ===== MAIN ===== */}
      <div className="header-main">
        <Container className="main-inner">
          <div className="header-middle">
            {/* LOGO */}
            <div className="logo" onClick={() => navigate("/")}>
              <div className="logo-box">S</div>
              <span>S Store</span>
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

              {/*  SEARCH SUGGEST */}
              <div className="search-suggest">
                {suggestCategories.map((c) => (
                  <span
                    key={c.id}
                    onClick={() => handleClickCategory(c)}
                    style={{ cursor: "pointer" }}
                  >
                    {c.name}
                  </span>
                ))}
              </div>
            
          </div>

          {/* CART */}
              <Badge count={cart?.totalItems || 0} showZero>
                <Button
                  type="text"
                  icon={<ShoppingCartOutlined />}
                  onClick={onOpenCart}
                />
              </Badge>
        </Container>
      </div>
    </header>
  )
}

export default Header

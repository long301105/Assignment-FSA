import { useState} from "react"
import { BrowserRouter as Router, Routes, Route} from "react-router-dom"
import { getAllCart } from "./api/Cart"
import Home from "./pages/HomeContainer/Home"
import ProductDetail from "./pages/ProductDetail/ProductDetail"
import SearchResult from "./pages/HomeContainer/sections/SearchResult"
import CategoryPage from "./pages/HomeContainer/sections/CategoryPage"
import { message } from "antd"
import Login from "./pages/LoginContainer/Login"
import Register from "./pages/RegisterContainer/Register"
import AdminLayout from "./pages/AdminContainer/AdminLayout"
import AdminProducts from "./pages/AdminContainer/AdminProduct"
import AdminCategory from "./pages/AdminContainer/AdminCategory"
import ProtectedRoute from "./components/Sercurity/ProtectedRoute"
import SearchLayout from "./components/Layout/Home/HeaderContainer"
import Cart from "./pages/HomeContainer/sections/Cart"
import Profile from "./pages/HomeContainer/sections/UserProfile"

function App() {
  const [cart, setCart] = useState(null)
  const [openCart, setOpenCart] = useState(false)

  const fetchCart = async () => {
    try {
      const data = await getAllCart()
      setCart(data)
    } catch (e) {
      console.log("Fetch cart error", e)
    }
  }

  const handleOpenCart = async () => {
    const user = localStorage.getItem("user")

    if (!user) {
      message.warning("Vui lòng đăng nhập để xem giỏ hàng")
      return
    }
    await fetchCart()
    setOpenCart(true)
  }

  return (
    <Router>
      {/* CART DRAWER */}
      <Cart
        open={openCart}
        onClose={() => setOpenCart(false)}/>
      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={
            <SearchLayout cart={cart} onOpenCart={handleOpenCart}>
              <Home />
            </SearchLayout>
          }
        />

        {/* PRODUCT DETAIL */}
        <Route
          path="/product/:id"
          element={
            <SearchLayout cart={cart} onOpenCart={handleOpenCart}>
              <ProductDetail fetchCart={fetchCart} />
            </SearchLayout>
          }
        />

        {/* SEARCH */}
        <Route
          path="/search"
          element={
            <SearchLayout cart={cart} onOpenCart={handleOpenCart}>
              <SearchResult />
            </SearchLayout>
          }
        />

        {/* CATEGORY */}
        <Route
          path="/category/:id"
          element={
            <SearchLayout cart={cart} onOpenCart={handleOpenCart}>
              <CategoryPage />
            </SearchLayout>
          }
        />


        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/profile"
          element={
            <SearchLayout cart={cart} onOpenCart={handleOpenCart}>
              <Profile/>
            </SearchLayout>
          }
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="product" element={<AdminProducts />} />
          <Route path="category" element={<AdminCategory />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { register } from "../../api/authService"
import "./Register.css"

const VN_PHONE_REGEX = /^0(3|5|7|8|9)\d{8}$/

const Register = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    username: "",
    password: "",
    phone: "",
    birthdate: "",
  })

  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    /* ===== FE VALIDATE NHẸ ===== */
    if (!VN_PHONE_REGEX.test(formData.phone)) {
      alert("Số điện thoại không hợp lệ (VN)")
      console.warn("Phone validate fail:", formData.phone)
      return
    }

    if (formData.password.length < 8) {
      alert("Mật khẩu tối thiểu 8 ký tự")
      console.warn("Password too short")
      return
    }

    try {
      setLoading(true)

      await register(
        formData.username,   // username
        formData.password,   // password
        formData.fullname,   // fullname
        formData.birthdate,  // birthdate yyyy-MM-dd
        formData.phone       // phone
      )

      alert("Đăng ký thành công! Vui lòng đăng nhập.")
      navigate("/login")
    } catch (err) {
        console.error("Register error:", err)

        const message =
          err.response?.data?.message ||
          err.response?.data?.error ||
          "Đăng ký Tài Khoảng Không Thành Vui Lòng Kiểm Tra Lại Tên Tài Có Thể Khoảng Bị Trùng"
        alert(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-right">
          <form className="auth-form" onSubmit={handleSubmit}>
            <h1>Tạo Tài Khoảng</h1>

            <input
              type="text"
              name="fullname"
              placeholder="Họ Và Tên"
              value={formData.fullname}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="username"
              placeholder="Tên Người Dùng"
              value={formData.username}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="birthdate"
              value={formData.birthdate}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Số Điện Thoại(VN)"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Mật Khẩu"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
            >
              {loading ? "Đang Đăng Kí..." : "Đăng Kí"}
            </button>
          </form>
        </div>

        <div className="auth-left">
          <h1>Xin Chào Bạn!</h1>
          <p>Xin Hãy Điền Đầy Đủ Các Thông Tin Sau Để Tạo Tài Khoảng</p>
          <Link to="/login">
            <button className="auth-switch-btn">Đăng Nhập</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Register

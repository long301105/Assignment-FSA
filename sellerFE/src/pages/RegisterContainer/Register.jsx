import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { register } from "../../api/authService"
import "./Register.css"

const Register = () => {
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  })

  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleRegisterSubmit = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)

      await register(
        registerData.email,     // username
        registerData.password,  // password
        registerData.name,      // fullname
        "2000-01-01"             // birthdate tạm
      )

      alert("Đăng ký thành công! Vui lòng đăng nhập.")
      navigate("/login")
    } catch (err) {
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-right">
          <form onSubmit={handleRegisterSubmit} className="auth-form">
            <h1>Create Account</h1>

            <input
              type="text"
              placeholder="Name"
              value={registerData.name}
              onChange={(e) =>
                setRegisterData({ ...registerData, name: e.target.value })
              }
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={registerData.email}
              onChange={(e) =>
                setRegisterData({ ...registerData, email: e.target.value })
              }
              required
            />

            <input
              type="tel"
              placeholder="Phone"
              value={registerData.phone}
              onChange={(e) =>
                setRegisterData({ ...registerData, phone: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={registerData.password}
              onChange={(e) =>
                setRegisterData({ ...registerData, password: e.target.value })
              }
              required
            />

            <button type="submit" className="auth-submit-btn" disabled={loading}>
              {loading ? "SIGNING UP..." : "SIGN UP"}
            </button>
          </form>
        </div>

        <div className="auth-left">
          <h1>Welcome Back!</h1>
          <p>To keep connected with us please login with your personal info</p>
          <Link to="/login">
            <button className="auth-switch-btn">SIGN IN</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Register

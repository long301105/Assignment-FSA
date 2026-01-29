
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../api/authService";
import "./Login.css";

const Login = () => {
  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  

  const handleLoginSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setLoading(true);

    try {
      const {role} = await login(
        loginData.username,
        loginData.password
      );

      // Redirect theo role
      if (role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
        console.log("Login error:", err);

        const message =
          err.response?.data?.message ||
          err.response?.data?.error ||
          "Login failed";

        setError(message);
      }
      finally {
      setLoading(false);
    }

  };


  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-right">
          <form onSubmit={handleLoginSubmit} className="auth-form">
            <h1>Đăng Nhập </h1>

            {error && <p className="auth-error">{error}</p>}

            <input
              type="text"
              placeholder="Username"
              value={loginData.username}
              onChange={(e) =>
                setLoginData({ ...loginData, username: e.target.value })
              }

              required
            />

            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
              required
            />

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
            >
              {loading ? "Đang Đăng Nhập.." : "Đăng Nhập"}
            </button>
          </form>
        </div>

        <div className="auth-left">
          <h1>Xin Chào Bạn!</h1>
          <p>Hãy Đang kí WebSide Của Chúng Tôi Để </p>
          <Link to="/register">
            <button className="auth-switch-btn">Đăng Ký</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;

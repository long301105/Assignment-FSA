import { Navigate } from "react-router-dom"

const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user"))

  // Chỉ ADMIN mới được vào /admin
  if (!user || user.role !== "ADMIN") {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute

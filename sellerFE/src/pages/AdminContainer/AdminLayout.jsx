import { Outlet } from "react-router-dom";
import AdminSidebar from "../../pages/AdminContainer/AdminSideBar";
import "./AdminLayout.css";

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      {/* --- SIDEBAR CỐ ĐỊNH --- */}
      <aside className="admin-sidebar admin-sidebar-fixed">
        <AdminSidebar />
      </aside>

      {/* --- CONTENT CHÍNH --- */}
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;

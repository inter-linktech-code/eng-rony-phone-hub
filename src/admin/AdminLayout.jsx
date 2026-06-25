import { Outlet, Link, useNavigate } from "react-router-dom";
import "./AdminLayout.css";

function AdminLayout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("adminAuth");
    navigate("/admin/login");
  };

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <h2>Eng Rony Admin</h2>

        <nav className="admin-links">

          <Link to="/admin">
            Dashboard
          </Link>

          <Link to="/admin/products">
            Products
          </Link>

          <Link to="/admin/add-product">
            Add Product
          </Link>

          <Link to="/admin/orders">
            Orders
          </Link>

        </nav>

        {/* LOGOUT */}
        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-content">
        <Outlet />
      </main>

    </div>
  );
}

export default AdminLayout;
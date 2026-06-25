import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="admin-dashboard">

      <h1>Admin Dashboard</h1>
      <p>Manage your store from here</p>

      {/* STATS SECTION (optional future data) */}
      <div className="stats-grid">

        <div className="stat-card">
          <h3>Products</h3>
          <span>Manage Inventory</span>
        </div>

        <div className="stat-card">
          <h3>Orders</h3>
          <span>View Customer Orders</span>
        </div>

        <div className="stat-card">
          <h3>Sales</h3>
          <span>Track Performance</span>
        </div>

      </div>

      {/* QUICK ACTIONS */}
      <h2 className="section-title">Quick Manage Categories</h2>

      <div className="grid-categories">

        <div
          className="category-card apple"
          onClick={() => navigate("/admin/apple")}
        >
          🍎 Apple
        </div>

        <div
          className="category-card samsung"
          onClick={() => navigate("/admin/samsung")}
        >
          📱 Samsung
        </div>

        <div
          className="category-card google"
          onClick={() => navigate("/admin/google")}
        >
          🔵 Google
        </div>

        <div
          className="category-card oppo"
          onClick={() => navigate("/admin/oppo")}
        >
          💚 Oppo
        </div>

      </div>

      {/* ACTION BUTTONS */}
      <div className="admin-actions">

        <button onClick={() => navigate("/admin/add-product")}>
          ➕ Add New Product
        </button>

        <button onClick={() => navigate("/admin/orders")}>
          📦 View Orders
        </button>

      </div>

    </div>
  );
}

export default Dashboard;
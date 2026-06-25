import { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";
import { CartContext } from "../context/CartContext";
import { AdminContext } from "../context/AdminContext";
import "./ProductGrid.css";

function ProductGrid({ brand }) {
  const { products, updateProduct, deleteProduct } = useContext(ProductContext);
  const { addToCart } = useContext(CartContext);
  const { isAdmin } = useContext(AdminContext);

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});

  // filter products by brand
  const filtered = products.filter((p) => p.brand === brand);

  const startEdit = (product) => {
    setEditingId(product.id);
    setForm(product);
  };

  const saveEdit = (id) => {
    updateProduct(id, form);
    setEditingId(null);
  };

  return (
    <div className="grid">

      {filtered.length === 0 ? (
        <p className="empty">No products found</p>
      ) : (
        filtered.map((p) => (
          <div key={p.id} className="card">

            {/* IMAGE */}
            <img src={p.image} alt={p.name} />

            {/* EDIT MODE */}
            {editingId === p.id ? (
              <>
                <input
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                />

                <input
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                  }
                />

                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                >
                  <option value="new">New</option>
                  <option value="stock">In Stock</option>
                  <option value="sold">Sold</option>
                  <option value="out">Out</option>
                </select>

                <button onClick={() => saveEdit(p.id)}>
                  Save
                </button>

                <button onClick={() => setEditingId(null)}>
                  Cancel
                </button>
              </>
            ) : (
              <>
                {/* NORMAL VIEW */}
                <h3>{p.name}</h3>

                <p className="price">
                  UGX {Number(p.price).toLocaleString()}
                </p>

                <span className={`status ${p.status}`}>
                  {p.status}
                </span>

                <button onClick={() => addToCart(p)}>
                  Add to Cart
                </button>

                {/* ADMIN CONTROLS */}
                {isAdmin && (
                  <div className="admin-controls">

                    <button onClick={() => startEdit(p)}>
                      ✏ Edit
                    </button>

                    <button onClick={() => deleteProduct(p.id)}>
                      🗑 Delete
                    </button>

                  </div>
                )}
              </>
            )}

          </div>
        ))
      )}

    </div>
  );
}

export default ProductGrid;
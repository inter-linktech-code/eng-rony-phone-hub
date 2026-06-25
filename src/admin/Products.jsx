import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import "./Products.css";

function Products() {
  const { products, deleteProduct } = useContext(ProductContext);

  return (
    <div className="products-page">

      <h2>Products</h2>

      {products.length === 0 ? (
        <p>No products yet</p>
      ) : (
        <div className="product-grid">

          {products.map((p) => (
            <div key={p.id} className="product-card">

              <img src={p.image} alt={p.name} />

              <h3>{p.name}</h3>
              <p>UGX {p.price}</p>
              <p>Status: {p.status}</p>

              <button onClick={() => deleteProduct(p.id)}>
                Delete
              </button>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Products;
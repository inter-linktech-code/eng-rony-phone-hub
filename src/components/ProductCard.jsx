import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./ProductCard.css";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const {
    name,
    price,
    image,
    storage,
    ram,
    battery,
    colors,
    status,
    stock
  } = product;

  const isOutOfStock = stock === "out-of-stock";

  return (
    <div className="product-card">

      {/* STATUS BADGE */}
      {status && (
        <span className={`badge ${status}`}>
          {status.toUpperCase()}
        </span>
      )}

      <img src={image} alt={name} />

      <h3>{name}</h3>

      {/* SPECS */}
      <div className="specs">
        {storage && <p>💾 {storage}</p>}
        {ram && <p>⚡ {ram}</p>}
        {battery && <p>🔋 {battery}</p>}
      </div>

      {/* COLORS */}
      {colors && (
        <div className="colors">
          {colors.map((c, i) => (
            <span key={i} className="color-dot">
              {c}
            </span>
          ))}
        </div>
      )}

      {/* PRICE */}
      <p className="price">
        UGX {price.toLocaleString()}
      </p>

      {/* BUTTON */}
      <button
        disabled={isOutOfStock}
        onClick={() => addToCart(product)}
        className={isOutOfStock ? "disabled" : ""}
      >
        {isOutOfStock ? "Out of Stock" : "Add to Cart"}
      </button>

    </div>
  );
}

export default ProductCard;
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

import "./FloatingCart.css";

function FloatingCart() {
  const { cart } = useContext(CartContext);

  const itemCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <Link to="/cart" className="floating-cart">

      <FaShoppingCart className="cart-icon" />

      {itemCount > 0 && (
        <span className="cart-count">
          {itemCount}
        </span>
      )}

    </Link>
  );
}

export default FloatingCart;
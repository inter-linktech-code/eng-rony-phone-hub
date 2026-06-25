import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  // TOTAL PRICE (safe conversion)
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price || 0),
    0
  );

  const sendWhatsApp = () => {
    let msg = "🛒 *ORDER FROM ENG RONY PHONE HUB*%0A%0A";

    cart.forEach((item, i) => {
      msg += `${i + 1}. ${item.name} - UGX ${item.price}%0A`;
    });

    msg += `%0A💰 *TOTAL: UGX ${total.toLocaleString()}*`;

    window.open(
      `https://wa.me/256756824119?text=${msg}`,
      "_blank"
    );
  };

  return (
    <div className="cart-page">

      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p className="empty">Your cart is empty 🛒</p>
      ) : (
        <div className="cart-container">

          {/* ITEMS */}
          <div className="cart-items">

            {cart.map((item) => (
              <div key={item.id} className="cart-item">

                {/* FIXED IMAGE FIELD */}
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-info">
                  <h3>{item.name}</h3>
                  <p>UGX {item.price}</p>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>

              </div>
            ))}

          </div>

          {/* SUMMARY */}
          <div className="cart-summary">

            <h2>Order Summary</h2>

            <p>Total Items: {cart.length}</p>

            <p className="total">
              Total: UGX {total.toLocaleString()}
            </p>

            <button
              className="checkout-btn"
              onClick={sendWhatsApp}
            >
              Checkout via WhatsApp
            </button>

            <button
              className="clear-btn"
              onClick={clearCart}
            >
              Clear Cart
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default Cart;
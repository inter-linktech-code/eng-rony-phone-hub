import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import CartProvider from "./context/CartContext";
import ProductProvider from "./context/ProductContext";
import OrderProvider from "./context/OrderContext";
import AdminProvider from "./context/AdminContext"; // ✅ ADD THIS

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <AdminProvider>
    <CartProvider>
      <ProductProvider>
        <OrderProvider>
          <App />
        </OrderProvider>
      </ProductProvider>
    </CartProvider>
  </AdminProvider>
);
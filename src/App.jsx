import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

import RequireAuth from "./admin/RequireAuth";

/* CUSTOMER PAGES */
import Home from "./pages/Home";
import Apple from "./pages/Apple";
import Samsung from "./pages/Samsung";
import Google from "./pages/Google";
import Oppo from "./pages/Oppo";
import Accessories from "./pages/Accessories";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

/* ADMIN PAGES */
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import Products from "./admin/Products";
import AddProduct from "./admin/AddProduct";
import Orders from "./admin/Orders";
import EditProduct from "./admin/EditProduct";
import Login from "./admin/Login";

function App() {
  return (
    <BrowserRouter>

      {/* ===================== */}
      {/* CUSTOMER LAYOUT */}
      {/* ===================== */}
      <Navbar />

      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* PRODUCTS */}
        <Route path="/apple" element={<Apple />} />
        <Route path="/samsung" element={<Samsung />} />
        <Route path="/google" element={<Google />} />
        <Route path="/oppo" element={<Oppo />} />
        <Route path="/accessories" element={<Accessories />} />

        {/* PRODUCT DETAILS */}
        <Route path="/product/:id" element={<ProductDetails />} />

        {/* CART */}
        <Route path="/cart" element={<Cart />} />

        {/* ===================== */}
        {/* ADMIN LOGIN */}
        {/* ===================== */}
        <Route path="/admin/login" element={<Login />} />

        {/* ===================== */}
        {/* ADMIN PANEL (PROTECTED) */}
        {/* ===================== */}
        <Route
          path="/admin"
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="add-product" element={<AddProduct />} />
          <Route path="orders" element={<Orders />} />
          <Route path="edit-product/:id" element={<EditProduct />} />
        </Route>

      </Routes>

      {/* FOOTER */}
      <Footer />

      {/* FLOATING WHATSAPP */}
      <FloatingWhatsApp />

    </BrowserRouter>
  );
}

export default App;
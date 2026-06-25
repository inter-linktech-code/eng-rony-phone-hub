import { Link } from "react-router-dom";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { useContext, useState } from "react";

import { CartContext } from "../context/CartContext";

import logo from "../assets/logo.jpg";

import "./Navbar.css";

function Navbar() {
  const { cart } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const totalItems = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  return (
    <nav className="navbar">

      {/* LOGO */}
      <Link
        to="/"
        className="navbar-logo"
        onClick={() => setMenuOpen(false)}
      >
        <img
          src={logo}
          alt="Eng Rony's Phone Hub"
        />

        <div className="logo-text">
          <h2>Eng Rony's</h2>
          <span>Phone Hub</span>
        </div>
      </Link>

      {/* MOBILE MENU BUTTON */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* NAVIGATION */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

        <li>
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/apple"
            onClick={() => setMenuOpen(false)}
          >
            Apple
          </Link>
        </li>

        <li>
          <Link
            to="/samsung"
            onClick={() => setMenuOpen(false)}
          >
            Samsung
          </Link>
        </li>

        <li>
          <Link
            to="/google"
            onClick={() => setMenuOpen(false)}
          >
            Google
          </Link>
        </li>

        <li>
          <Link
            to="/oppo"
            onClick={() => setMenuOpen(false)}
          >
            Oppo
          </Link>
        </li>

        <li>
          <Link
            to="/accessories"
            onClick={() => setMenuOpen(false)}
          >
            Accessories
          </Link>
        </li>

        {/* MOBILE CART */}
        <li className="mobile-only">
          <Link
            to="/cart"
            className="mobile-cart"
            onClick={() => setMenuOpen(false)}
          >
            <FaShoppingCart />
            <span>{totalItems}</span>
            Cart
          </Link>
        </li>

      </ul>

      {/* DESKTOP CART */}
      <Link
        to="/cart"
        className="cart-link"
      >
        <FaShoppingCart />

        <span>
          {totalItems}
        </span>
      </Link>

    </nav>
  );
}

export default Navbar;
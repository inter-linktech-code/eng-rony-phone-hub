import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Accessories.css";

/* ================= IMAGES ================= */

import case1 from "../assets/case1.jpg";
import case2 from "../assets/case2.jpg";
import case3 from "../assets/case3.jpg";

import charger1 from "../assets/charger1.jpg";
import charger2 from "../assets/charger2.jpg";

import ear1 from "../assets/ear1.jpg";
import ear2 from "../assets/ear2.jpg";

import power1 from "../assets/power1.jpg";
import watch1 from "../assets/watch1.jpg";

/* ================= PRODUCTS ================= */

const products = [
  // CASES
  { id: 1, name: "Silicone Phone Case", category: "Case", price: 35000, img: case1 },
  { id: 2, name: "Luxury Leather Case", category: "Case", price: 55000, img: case2 },
  { id: 3, name: "Transparent Case", category: "Case", price: 25000, img: case3 },

  // CHARGERS
  { id: 4, name: "Fast Charger 25W", category: "Charger", price: 60000, img: charger1 },
  { id: 5, name: "Super Fast Charger 45W", category: "Charger", price: 90000, img: charger2 },

  // EARPHONES
  { id: 6, name: "Wireless Earbuds", category: "Audio", price: 120000, img: ear1 },
  { id: 7, name: "Premium Bass Earphones", category: "Audio", price: 85000, img: ear2 },

  // POWER BANK
  { id: 8, name: "20,000mAh Power Bank", category: "Power", price: 150000, img: power1 },

  // SMART WATCH
  { id: 9, name: "Smart Watch Series", category: "Watch", price: 180000, img: watch1 },
];

function Accessories() {
  const [filter, setFilter] = useState("ALL");
  const { addToCart } = useContext(CartContext);

  const filtered =
    filter === "ALL"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <div className="accessories-page">

      <h1>Phone Accessories</h1>

      {/* FILTERS */}
      <div className="filter-buttons">

        <button onClick={() => setFilter("ALL")} className={filter === "ALL" ? "active" : ""}>
          All
        </button>

        <button onClick={() => setFilter("Case")} className={filter === "Case" ? "active" : ""}>
          Cases
        </button>

        <button onClick={() => setFilter("Charger")} className={filter === "Charger" ? "active" : ""}>
          Chargers
        </button>

        <button onClick={() => setFilter("Audio")} className={filter === "Audio" ? "active" : ""}>
          Earphones
        </button>

        <button onClick={() => setFilter("Power")} className={filter === "Power" ? "active" : ""}>
          Power Banks
        </button>

        <button onClick={() => setFilter("Watch")} className={filter === "Watch" ? "active" : ""}>
          Smart Watches
        </button>

      </div>

      {/* PRODUCTS GRID */}
      <div className="accessories-grid">

        {filtered.map((p) => (
          <div key={p.id} className="accessory-card">

            <img src={p.img} alt={p.name} />

            <h3>{p.name}</h3>

            <p className="category">{p.category}</p>

            <p className="price">
              UGX {p.price.toLocaleString()}
            </p>

            <button onClick={() => addToCart(p)}>
              Add to Cart
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Accessories;
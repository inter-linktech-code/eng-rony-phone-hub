import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Google.css";

/* IMAGES (match your assets names) */
import pixel6 from "../assets/pixel6.jpg";
import pixel6pro from "../assets/pixel6pro.jpg";

import pixel7 from "../assets/pixel7.jpg";
import pixel7pro from "../assets/pixel7pro.jpg";

import pixel8 from "../assets/pixel8.jpg";
import pixel8pro from "../assets/pixel8pro.jpg";

import pixel9 from "../assets/pixel9.jpg";
import pixel9pro from "../assets/pixel9pro.jpg";
import pixel9proxl from "../assets/pixel9proxl.jpg";

const products = [
  // PIXEL 6
  { id: 1, name: "Google Pixel 6", series: "6", price: 2200000, img: pixel6 },
  { id: 2, name: "Google Pixel 6 Pro", series: "6", price: 2700000, img: pixel6pro },

  // PIXEL 7
  { id: 3, name: "Google Pixel 7", series: "7", price: 3200000, img: pixel7 },
  { id: 4, name: "Google Pixel 7 Pro", series: "7", price: 3700000, img: pixel7pro },

  // PIXEL 8
  { id: 5, name: "Google Pixel 8", series: "8", price: 4200000, img: pixel8 },
  { id: 6, name: "Google Pixel 8 Pro", series: "8", price: 4700000, img: pixel8pro },

  // PIXEL 9 (LATEST)
  { id: 7, name: "Google Pixel 9", series: "9", price: 5200000, img: pixel9 },
  { id: 8, name: "Google Pixel 9 Pro", series: "9", price: 5800000, img: pixel9pro },
  { id: 9, name: "Google Pixel 9 Pro XL", series: "9", price: 6400000, img: pixel9proxl },
];

function Google() {
  const [filter, setFilter] = useState("ALL");
  const { addToCart } = useContext(CartContext);

  const filtered =
    filter === "ALL"
      ? products
      : products.filter((p) => p.series === filter);

  return (
    <div className="google-page">

      <h1>Google Pixel Phones</h1>

      {/* FILTERS */}
      <div className="filter-buttons">

        <button onClick={() => setFilter("ALL")} className={filter === "ALL" ? "active" : ""}>
          All
        </button>

        <button onClick={() => setFilter("6")} className={filter === "6" ? "active" : ""}>
          Pixel 6
        </button>

        <button onClick={() => setFilter("7")} className={filter === "7" ? "active" : ""}>
          Pixel 7
        </button>

        <button onClick={() => setFilter("8")} className={filter === "8" ? "active" : ""}>
          Pixel 8
        </button>

        <button onClick={() => setFilter("9")} className={filter === "9" ? "active" : ""}>
          Pixel 9 (Latest)
        </button>

      </div>

      {/* PRODUCTS */}
      <div className="google-grid">

        {filtered.map((p) => (
          <div key={p.id} className="google-card">

            <img src={p.img} alt={p.name} />

            <h3>{p.name}</h3>

            <p className="series">Pixel {p.series}</p>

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

export default Google;
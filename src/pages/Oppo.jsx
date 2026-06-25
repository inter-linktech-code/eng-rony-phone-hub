import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Oppo.css";

/* ================= IMAGES ================= */

import oppoa32 from "../assets/oppoa32.jpg";
import oppoa53 from "../assets/oppoa53.jpg";
import oppoa54 from "../assets/oppoa54.jpg";
import oppoa57 from "../assets/oppoa57.jpg";
import oppoa58 from "../assets/oppoa58.jpg";
import oppoa77 from "../assets/oppoa77.jpg";
import oppoa78 from "../assets/oppoa78.jpg";

/* Reno Series */
import opporeno7 from "../assets/opporeno7.jpg";
import opporeno8 from "../assets/opporeno8.jpg";
import opporeno10 from "../assets/opporeno10.jpg";
import opporeno11 from "../assets/opporeno11.jpg";

/* ================= PRODUCTS ================= */

const products = [
  // 🔹 A SERIES (START FROM A32)
  { id: 1, name: "Oppo A32", series: "A", price: 650000, img: oppoa32 },
  { id: 2, name: "Oppo A53", series: "A", price: 750000, img: oppoa53 },
  { id: 3, name: "Oppo A54", series: "A", price: 850000, img: oppoa54 },
  { id: 4, name: "Oppo A57", series: "A", price: 950000, img: oppoa57 },
  { id: 5, name: "Oppo A58", series: "A", price: 1050000, img: oppoa58 },
  { id: 6, name: "Oppo A77", series: "A", price: 1200000, img: oppoa77 },
  { id: 7, name: "Oppo A78", series: "A", price: 1350000, img: oppoa78 },

  // 🔹 RENO SERIES
  { id: 8, name: "Oppo Reno 7", series: "RENO", price: 1600000, img: opporeno7 },
  { id: 9, name: "Oppo Reno 8", series: "RENO", price: 1900000, img: opporeno8 },
  { id: 10, name: "Oppo Reno 10", series: "RENO", price: 2400000, img: opporeno10 },
  { id: 11, name: "Oppo Reno 11", series: "RENO", price: 2800000, img: opporeno11 },
];

function Oppo() {
  const [filter, setFilter] = useState("ALL");
  const { addToCart } = useContext(CartContext);

  const filtered =
    filter === "ALL"
      ? products
      : products.filter((p) => p.series === filter);

  return (
    <div className="oppo-page">

      <h1>Oppo Phones</h1>

      {/* FILTERS */}
      <div className="filter-buttons">

        <button onClick={() => setFilter("ALL")} className={filter === "ALL" ? "active" : ""}>
          All
        </button>

        <button onClick={() => setFilter("A")} className={filter === "A" ? "active" : ""}>
          A Series
        </button>

        <button onClick={() => setFilter("RENO")} className={filter === "RENO" ? "active" : ""}>
          Reno Series
        </button>

      </div>

      {/* PRODUCTS GRID */}
      <div className="oppo-grid">

        {filtered.map((p) => (
          <div key={p.id} className="oppo-card">

            <img src={p.img} alt={p.name} />

            <h3>{p.name}</h3>

            <p className="series">{p.series}</p>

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

export default Oppo;
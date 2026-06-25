import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Samsung.css";

/* ===================== IMAGES ===================== */

// S SERIES
import s8 from "../assets/s8.jpg";
import s9 from "../assets/s9.jpg";
import s10 from "../assets/s10.jpg";
import s20 from "../assets/s20.jpg";
import s21 from "../assets/s21.jpg";
import s22 from "../assets/s22.jpg";
import s23 from "../assets/s23.jpg";
import s24 from "../assets/s24.jpg";

// S PLUS
import s8plus from "../assets/s8plus.jpg";
import s9plus from "../assets/s9plus.jpg";
import s10plus from "../assets/s10plus.jpg";
import s20plus from "../assets/s20plus.jpg";
import s21plus from "../assets/s21plus.jpg";
import s22plus from "../assets/s22plus.jpg";
import s23plus from "../assets/s23plus.jpg";
import s24plus from "../assets/s24plus.jpg";

// S ULTRA
import s20ultra from "../assets/s20ultra.jpg";
import s21ultra from "../assets/s21ultra.jpg";
import s22ultra from "../assets/s22ultra.jpg";
import s23ultra from "../assets/s23ultra.jpg";
import s24ultra from "../assets/s24ultra.jpg";
import s25ultra from "../assets/s25ultra.jpg";
import s26ultra from "../assets/s26ultra.jpg";

// NOTE SERIES
import note8 from "../assets/note8.jpg";
import note9 from "../assets/note9.jpg";
import note10 from "../assets/note10.jpg";
import note20 from "../assets/note20.jpg";
import note20ultra from "../assets/note20ultra.jpg";

// A SERIES
import a30 from "../assets/a30.jpg";
import a50 from "../assets/a50.jpg";
import a70 from "../assets/a70.jpg";
import a90 from "../assets/a90.jpg";

// M SERIES
import m20 from "../assets/m20.jpg";
import m30 from "../assets/m30.jpg";
import m31 from "../assets/m31.jpg";
import m51 from "../assets/m51.jpg";

/* ===================== PRODUCTS ===================== */

const products = [
  // S SERIES
  { id: 1, name: "Galaxy S8", series: "S", price: 900000, img: s8 },
  { id: 2, name: "Galaxy S9", series: "S", price: 1200000, img: s9 },
  { id: 3, name: "Galaxy S10", series: "S", price: 1600000, img: s10 },
  { id: 4, name: "Galaxy S20", series: "S", price: 2200000, img: s20 },
  { id: 5, name: "Galaxy S21", series: "S", price: 2600000, img: s21 },
  { id: 6, name: "Galaxy S22", series: "S", price: 3200000, img: s22 },
  { id: 7, name: "Galaxy S23", series: "S", price: 3800000, img: s23 },
  { id: 8, name: "Galaxy S24", series: "S", price: 4500000, img: s24 },

  // S PLUS
  { id: 9, name: "Galaxy S8+", series: "SPLUS", price: 1100000, img: s8plus },
  { id: 10, name: "Galaxy S9+", series: "SPLUS", price: 1400000, img: s9plus },
  { id: 11, name: "Galaxy S10+", series: "SPLUS", price: 1800000, img: s10plus },
  { id: 12, name: "Galaxy S20+", series: "SPLUS", price: 2400000, img: s20plus },
  { id: 13, name: "Galaxy S21+", series: "SPLUS", price: 2800000, img: s21plus },
  { id: 14, name: "Galaxy S22+", series: "SPLUS", price: 3400000, img: s22plus },
  { id: 15, name: "Galaxy S23+", series: "SPLUS", price: 4000000, img: s23plus },
  { id: 16, name: "Galaxy S24+", series: "SPLUS", price: 4700000, img: s24plus },

  // S ULTRA
  { id: 17, name: "Galaxy S20 Ultra", series: "SULTRA", price: 2800000, img: s20ultra },
  { id: 18, name: "Galaxy S21 Ultra", series: "SULTRA", price: 3200000, img: s21ultra },
  { id: 19, name: "Galaxy S22 Ultra", series: "SULTRA", price: 3800000, img: s22ultra },
  { id: 20, name: "Galaxy S23 Ultra", series: "SULTRA", price: 4500000, img: s23ultra },
  { id: 21, name: "Galaxy S24 Ultra", series: "SULTRA", price: 5200000, img: s24ultra },
  { id: 22, name: "Galaxy S25 Ultra", series: "SULTRA", price: 6000000, img: s25ultra },
  { id: 23, name: "Galaxy S26 Ultra", series: "SULTRA", price: 6800000, img: s26ultra },

  // NOTE
  { id: 24, name: "Galaxy Note 8", series: "NOTE", price: 1100000, img: note8 },
  { id: 25, name: "Galaxy Note 9", series: "NOTE", price: 1300000, img: note9 },
  { id: 26, name: "Galaxy Note 10", series: "NOTE", price: 1600000, img: note10 },
  { id: 27, name: "Galaxy Note 20", series: "NOTE", price: 2200000, img: note20 },
  { id: 28, name: "Galaxy Note 20 Ultra", series: "NOTE", price: 2800000, img: note20ultra },

  // A SERIES
  { id: 29, name: "Galaxy A30", series: "A", price: 700000, img: a30 },
  { id: 30, name: "Galaxy A50", series: "A", price: 900000, img: a50 },
  { id: 31, name: "Galaxy A70", series: "A", price: 1100000, img: a70 },
  { id: 32, name: "Galaxy A90", series: "A", price: 1300000, img: a90 },

  // M SERIES
  { id: 33, name: "Galaxy M20", series: "M", price: 650000, img: m20 },
  { id: 34, name: "Galaxy M30", series: "M", price: 800000, img: m30 },
  { id: 35, name: "Galaxy M31", series: "M", price: 950000, img: m31 },
  { id: 36, name: "Galaxy M51", series: "M", price: 1200000, img: m51 },
];

/* ===================== COMPONENT ===================== */

function Samsung() {
  const [filter, setFilter] = useState("ALL");
  const { addToCart } = useContext(CartContext);

  const filtered =
    filter === "ALL"
      ? products
      : products.filter((p) => p.series === filter);

  return (
    <div className="samsung-page">

      <h1>Samsung Phones</h1>

      {/* FILTERS */}
      <div className="filter-buttons">

        <button onClick={() => setFilter("ALL")} className={filter === "ALL" ? "active" : ""}>
          All
        </button>

        <button onClick={() => setFilter("S")} className={filter === "S" ? "active" : ""}>
          S Series
        </button>

        <button onClick={() => setFilter("SPLUS")} className={filter === "SPLUS" ? "active" : ""}>
          S+
        </button>

        <button onClick={() => setFilter("SULTRA")} className={filter === "SULTRA" ? "active" : ""}>
          S Ultra 🔥
        </button>

        <button onClick={() => setFilter("NOTE")} className={filter === "NOTE" ? "active" : ""}>
          Note Series
        </button>

        <button onClick={() => setFilter("A")} className={filter === "A" ? "active" : ""}>
          A Series
        </button>

        <button onClick={() => setFilter("M")} className={filter === "M" ? "active" : ""}>
          M Series
        </button>

      </div>

      {/* PRODUCTS */}
      <div className="samsung-grid">

        {filtered.map((p) => (
          <div key={p.id} className="samsung-card">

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

export default Samsung;
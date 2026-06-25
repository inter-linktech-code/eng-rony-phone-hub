import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./Apple.css";

/* IMAGES (you match these names in assets) */
import iphonex from "../assets/iphonex.jpg";
import iphonexr from "../assets/iphonexr.jpg";

import iphone11 from "../assets/iphone11.jpg";
import iphone11pro from "../assets/iphone11pro.jpg";
import iphone11promax from "../assets/iphone11promax.jpg";

import iphone12 from "../assets/iphone12.jpg";
import iphone12pro from "../assets/iphone12pro.jpg";
import iphone12promax from "../assets/iphone12promax.jpg";

import iphone13 from "../assets/iphone13.jpg";
import iphone13pro from "../assets/iphone13pro.jpg";
import iphone13promax from "../assets/iphone13promax.jpg";

import iphone14 from "../assets/iphone14.jpg";
import iphone14pro from "../assets/iphone14pro.jpg";
import iphone14promax from "../assets/iphone14promax.jpg";

import iphone15 from "../assets/iphone15.jpg";
import iphone15pro from "../assets/iphone15pro.jpg";
import iphone15promax from "../assets/iphone15promax.jpg";

import iphone16 from "../assets/iphone16.jpg";
import iphone16pro from "../assets/iphone16pro.jpg";
import iphone16promax from "../assets/iphone16promax.jpg";

import iphone17 from "../assets/iphone17.jpg";
import iphone17pro from "../assets/iphone17pro.jpg";
import iphone17promax from "../assets/iphone17promax.jpg";

const products = [
  // X SERIES
  { id: 1, name: "iPhone X", series: "X", price: 900000, img: iphonex },
  { id: 2, name: "iPhone XR", series: "X", price: 1100000, img: iphonexr },

  // 11 SERIES
  { id: 3, name: "iPhone 11", series: "11", price: 1300000, img: iphone11 },
  { id: 4, name: "iPhone 11 Pro", series: "11", price: 1600000, img: iphone11pro },
  { id: 5, name: "iPhone 11 Pro Max", series: "11", price: 1800000, img: iphone11promax },

  // 12 SERIES
  { id: 6, name: "iPhone 12", series: "12", price: 2000000, img: iphone12 },
  { id: 7, name: "iPhone 12 Pro", series: "12", price: 2300000, img: iphone12pro },
  { id: 8, name: "iPhone 12 Pro Max", series: "12", price: 2600000, img: iphone12promax },

  // 13 SERIES
  { id: 9, name: "iPhone 13", series: "13", price: 2500000, img: iphone13 },
  { id: 10, name: "iPhone 13 Pro", series: "13", price: 2800000, img: iphone13pro },
  { id: 11, name: "iPhone 13 Pro Max", series: "13", price: 3200000, img: iphone13promax },

  // 14 SERIES
  { id: 12, name: "iPhone 14", series: "14", price: 3000000, img: iphone14 },
  { id: 13, name: "iPhone 14 Pro", series: "14", price: 3600000, img: iphone14pro },
  { id: 14, name: "iPhone 14 Pro Max", series: "14", price: 4000000, img: iphone14promax },

  // 15 SERIES
  { id: 15, name: "iPhone 15", series: "15", price: 3800000, img: iphone15 },
  { id: 16, name: "iPhone 15 Pro", series: "15", price: 4500000, img: iphone15pro },
  { id: 17, name: "iPhone 15 Pro Max", series: "15", price: 5200000, img: iphone15promax },

  // 16 SERIES
  { id: 18, name: "iPhone 16", series: "16", price: 4800000, img: iphone16 },
  { id: 19, name: "iPhone 16 Pro", series: "16", price: 5600000, img: iphone16pro },
  { id: 20, name: "iPhone 16 Pro Max", series: "16", price: 6200000, img: iphone16promax },

  // 17 SERIES
  { id: 21, name: "iPhone 17", series: "17", price: 6500000, img: iphone17 },
  { id: 22, name: "iPhone 17 Pro", series: "17", price: 7200000, img: iphone17pro },
  { id: 23, name: "iPhone 17 Pro Max", series: "17", price: 8000000, img: iphone17promax },
];

function Apple() {
  const [filter, setFilter] = useState("ALL");
  const { addToCart } = useContext(CartContext);

  const filtered =
    filter === "ALL"
      ? products
      : products.filter((p) => p.series === filter);

  return (
    <div className="apple-page">

      <h1>Apple iPhones</h1>

      {/* FILTERS */}
      <div className="filter-buttons">

        <button onClick={() => setFilter("ALL")} className={filter === "ALL" ? "active" : ""}>
          All
        </button>

        <button onClick={() => setFilter("X")} className={filter === "X" ? "active" : ""}>
          X Series
        </button>

        <button onClick={() => setFilter("11")} className={filter === "11" ? "active" : ""}>
          iPhone 11
        </button>

        <button onClick={() => setFilter("12")} className={filter === "12" ? "active" : ""}>
          iPhone 12
        </button>

        <button onClick={() => setFilter("13")} className={filter === "13" ? "active" : ""}>
          iPhone 13
        </button>

        <button onClick={() => setFilter("14")} className={filter === "14" ? "active" : ""}>
          iPhone 14
        </button>

        <button onClick={() => setFilter("15")} className={filter === "15" ? "active" : ""}>
          iPhone 15
        </button>

        <button onClick={() => setFilter("16")} className={filter === "16" ? "active" : ""}>
          iPhone 16
        </button>

        <button onClick={() => setFilter("17")} className={filter === "17" ? "active" : ""}>
          iPhone 17
        </button>

      </div>

      {/* PRODUCTS */}
      <div className="apple-grid">

        {filtered.map((p) => (
          <div key={p.id} className="apple-card">

            <img src={p.img} alt={p.name} />

            <h3>{p.name}</h3>

            <p className="series">Series {p.series}</p>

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

export default Apple;
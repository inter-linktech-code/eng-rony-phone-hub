import { useEffect, useState } from "react";
import {
  FaCheckCircle,
  FaTruck,
  FaHeadset,
  FaStar,
} from "react-icons/fa";

import HeroSlider from "../components/HeroSlider";

import hotdeal1 from "../assets/hotdeal1.jpg";
import hotdeal2 from "../assets/hotdeal2.jpg";
import hotdeal3 from "../assets/hotdeal3.jpg";
import hotdeal4 from "../assets/hotdeal4.jpg";

import arrival1 from "../assets/arrival1.jpg";
import arrival2 from "../assets/arrival2.jpg";
import arrival3 from "../assets/arrival3.jpg";
import arrival4 from "../assets/arrival4.jpg";

import product1 from "../assets/product1.jpg";
import product2 from "../assets/product2.jpg";
import product3 from "../assets/product3.jpg";
import product4 from "../assets/product4.jpg";
import product5 from "../assets/product5.jpg";
import product6 from "../assets/product6.jpg";

import "./Home.css";

function Home() {
  const reviews = [
    {
      name: "Brian M.",
      text: "I purchased an iPhone from Eng Rony's Phone Hub and the experience was exceptional. The phone was exactly as advertised, the battery health was excellent, and the customer service team guided me through every step. I highly recommend them to anyone looking for genuine smartphones."
    },

    {
      name: "Sarah N.",
      text: "What impressed me most was the honesty and professionalism. I visited the French Plaza branch and was able to compare several devices before making my purchase. The staff were patient, knowledgeable and never pressured me. I left with a perfect Samsung Galaxy device."
    },

    {
      name: "Moses K.",
      text: "I ordered my phone while at work and received it the very same day in Kampala. The delivery process was smooth, the packaging was secure and the phone looked brand new. This is now my go-to shop for smartphones and accessories."
    },

    {
      name: "Aisha T.",
      text: "Finding a trustworthy smartphone dealer can be difficult, but Eng Rony's Phone Hub exceeded my expectations. Their devices are genuine, prices are fair and after-sales support is outstanding. I have since referred several friends and family members."
    },

    {
      name: "Daniel W.",
      text: "The Clock Tower Mall branch helped me upgrade from my old device to a premium iPhone. The team explained all available options and helped me choose the right phone for my budget. Excellent customer care, genuine products and a professional shopping experience."
    }
  ];

  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) =>
        prev === reviews.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <HeroSlider />

      {/* FEATURES */}

      <section className="features">

        <div className="feature-card">
          <FaCheckCircle />
          <h3>Genuine Products</h3>
          <p>
            100% authentic UK used smartphones
          </p>
        </div>

        <div className="feature-card">
          <FaTruck />
          <h3>Fast Delivery</h3>
          <p>
            Same-day delivery available in Kampala
          </p>
        </div>

        <div className="feature-card">
          <FaHeadset />
          <h3>24/7 Support</h3>
          <p>
            Dedicated customer service team
            always ready to help
          </p>
        </div>

      </section>

      {/* HOT DEALS */}

      <section className="section">

        <h2>🔥 Hot Deals</h2>

        <div className="products-grid">

          <div className="product-card">
            <img src={hotdeal1} alt="Hot Deal Phone" />
            <h3>Samsung Galaxy</h3>
          </div>

          <div className="product-card">
            <img src={hotdeal2} alt="Hot Deal Phone" />
            <h3>iPhone Pro</h3>
          </div>

          <div className="product-card">
            <img src={hotdeal3} alt="Hot Deal Phone" />
            <h3>Google Pixel</h3>
          </div>

          <div className="product-card">
            <img src={hotdeal4} alt="Hot Deal Phone" />
            <h3>Oppo Find</h3>
          </div>

        </div>

      </section>

      {/* NEW ARRIVALS */}

      <section className="section">

        <h2>✨ New Arrivals</h2>

        <div className="products-grid">

          <div className="product-card">
            <img src={arrival1} alt="New Arrival" />
            <h3>Latest iPhone</h3>
          </div>

          <div className="product-card">
            <img src={arrival2} alt="New Arrival" />
            <h3>Galaxy Ultra</h3>
          </div>

          <div className="product-card">
            <img src={arrival3} alt="New Arrival" />
            <h3>Google Pixel</h3>
          </div>

          <div className="product-card">
            <img src={arrival4} alt="New Arrival" />
            <h3>Oppo Series</h3>
          </div>

        </div>

      </section>

      {/* ALL PRODUCTS */}

      <section className="section">

        <h2>📱 All Products</h2>

        <div className="products-grid">

          <div className="product-card">
            <img src={product1} alt="iPhone" />
            <h3>iPhone</h3>
          </div>

          <div className="product-card">
            <img src={product2} alt="Samsung" />
            <h3>Samsung</h3>
          </div>

          <div className="product-card">
            <img src={product3} alt="Google Pixel" />
            <h3>Google Pixel</h3>
          </div>

          <div className="product-card">
            <img src={product4} alt="Oppo" />
            <h3>Oppo</h3>
          </div>

          <div className="product-card">
            <img src={product5} alt="Accessories" />
            <h3>Accessories</h3>
          </div>

          <div className="product-card">
            <img src={product6} alt="Smart Gadgets" />
            <h3>Smart Gadgets</h3>
          </div>

        </div>

      </section>

      {/* REVIEWS */}

      <section className="reviews">

        <div className="reviews-header">

          <span className="section-tag">
            CUSTOMER FEEDBACK
          </span>

          <h2>Customer Reviews</h2>

          <p>
            Thousands of satisfied customers trust
            Eng Rony's Phone Hub for genuine smartphones,
            competitive prices and outstanding service.
          </p>

        </div>

        <div className="review-box">

          <div className="quote-mark">
            ❝
          </div>

          <div className="review-stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>

          <h3>
            {reviews[currentReview].name}
          </h3>

          <p>
            {reviews[currentReview].text}
          </p>

        </div>

        <div className="review-dots">

          {reviews.map((_, index) => (
            <span
              key={index}
              className={
                currentReview === index
                  ? "review-dot active"
                  : "review-dot"
              }
              onClick={() => setCurrentReview(index)}
            />
          ))}

        </div>

      </section>

      {/* CTA */}

      <section className="cta">

        <h2>
          Ready to Upgrade Your Device?
        </h2>

        <p>
          Browse our collection of premium smartphones
          and find your perfect match today.
        </p>

        <button>
          Shop Now
        </button>

      </section>
    </>
  );
}

export default Home;
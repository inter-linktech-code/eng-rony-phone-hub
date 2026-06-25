import { useEffect, useState } from "react";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";

import slide1 from "../assets/slider1.jpg";
import slide2 from "../assets/slider2.jpg";
import slide3 from "../assets/slider3.jpg";
import slide4 from "../assets/slider4.jpg";
import slide5 from "../assets/slider5.jpg";
import slide6 from "../assets/slider6.jpg";

import "./HeroSlider.css";

const slides = [
  {
    image: slide1,
    title: "Latest iPhones",
    subtitle: "Explore Apple's latest innovations."
  },
  {
    image: slide2,
    title: "Samsung Galaxy Series",
    subtitle: "Premium performance and design."
  },
  {
    image: slide3,
    title: "Google Pixel",
    subtitle: "AI-powered photography."
  },
  {
    image: slide4,
    title: "Oppo Collection",
    subtitle: "Stylish and powerful devices."
  },
  {
    image: slide5,
    title: "Premium Accessories",
    subtitle: "Cases, Chargers, Earbuds & More."
  },
  {
    image: slide6,
    title: "Hot Deals",
    subtitle: "Amazing offers on top gadgets."
  }
];

function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="hero-slider"
      style={{
        backgroundImage: `url(${slides[current].image})`
      }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-content">

        <span className="hero-badge">
          Eng Rony's Phone Hub
        </span>

        <h1>{slides[current].title}</h1>

        <p>{slides[current].subtitle}</p>

        <div className="hero-buttons">

          <button className="shop-btn">
            Shop Now
            <FaArrowRight />
          </button>

          <a
            href="tel:0756824119"
            className="call-btn"
          >
            <FaPhoneAlt />
            Call Us
          </a>

        </div>

      </div>

      <div className="slider-dots">
        {slides.map((_, index) => (
          <span
            key={index}
            className={
              current === index
                ? "dot active"
                : "dot"
            }
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>

    </section>
  );
}

export default HeroSlider;
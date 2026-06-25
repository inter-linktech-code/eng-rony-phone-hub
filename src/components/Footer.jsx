import {
  FaPhone,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-box">

          <h2>Eng Rony's Phone Hub</h2>

          <p>
            Premium smartphones, accessories and gadgets
            at affordable prices in Kampala.
          </p>

          <div className="footer-social">

            <a
              href="https://wa.me/256756824119"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp />
            </a>

            <a href="tel:+256756824119">
              <FaPhone />
            </a>

            <a href="mailto:info@engrony.ug">
              <FaEnvelope />
            </a>

          </div>

        </div>

        {/* LOCATIONS */}
        <div className="footer-box">

          <h3>Our Locations</h3>

          <p>
            <FaMapMarkerAlt /> French Plaza, Level 2
            <br />
            Shop FPS2-48
          </p>

          <p>
            <FaMapMarkerAlt /> Clock Tower Mall
            <br />
            Ground Floor Shop CT-128
          </p>

        </div>

        {/* CONTACT */}
        <div className="footer-box">

          <h3>Contact Us</h3>

          <p>
            <a href="tel:+256756824119">
              📞 0756 824 119
            </a>
          </p>

          <p>
            <a href="tel:+256781557803">
              📞 0781 557 803
            </a>
          </p>

          <p>
            <a
              href="https://wa.me/256756824119"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp /> WhatsApp Orders Available
            </a>
          </p>

        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Eng Rony's Phone Hub.
          All Rights Reserved.
        </p>

        <p>
          Powered by{" "}
          <a
            href="https://inter-linktech.com"
            target="_blank"
            rel="noopener noreferrer"
            className="powered-link"
          >
            INTER-LINK TECH
          </a>
        </p>

      </div>

    </footer>
  );
}

export default Footer;
import { FaWhatsapp } from "react-icons/fa";
import "./FloatingWhatsApp.css";

function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/256756824119?text=Hello%20Eng%20Rony's%20Phone%20Hub,%20I'm%20interested%20in%20one%20of%20your%20phones."
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
    >
      <FaWhatsapp />
    </a>
  );
}

export default FloatingWhatsApp;
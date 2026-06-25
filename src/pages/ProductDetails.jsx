import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./ProductDetails.css";

function ProductDetails() {
  return (
    <>
      <Navbar />

      <div className="product-details-page">
        <h1>Product Details</h1>
        <p>Selected product information will appear here.</p>
      </div>

      <Footer />
    </>
  );
}

export default ProductDetails;
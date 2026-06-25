import { useContext, useState } from "react";
import { ProductContext } from "../context/ProductContext";
import "./AddProduct.css";

function AddProduct() {
  const { addProduct } = useContext(ProductContext);

  const [form, setForm] = useState({
    name: "",
    price: "",
    status: "new",
    brand: "apple",
    image: "",
  });

  // IMAGE UPLOAD (base64)
  const handleImage = (e) => {
    const file = e.target.files[0];

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.price || !form.image) {
      alert("Please fill all fields!");
      return;
    }

    addProduct(form);

    alert("Product added successfully!");

    // RESET FORM
    setForm({
      name: "",
      price: "",
      status: "new",
      brand: "apple",
      image: "",
    });
  };

  return (
    <div className="add-product">

      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>

        {/* NAME */}
        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
        />

        {/* PRICE */}
        <input
          name="price"
          placeholder="Price (UGX)"
          value={form.price}
          onChange={handleChange}
        />

        {/* BRAND (NEW) */}
        <select
          name="brand"
          value={form.brand}
          onChange={handleChange}
        >
          <option value="apple">Apple</option>
          <option value="samsung">Samsung</option>
          <option value="google">Google</option>
          <option value="oppo">Oppo</option>
          <option value="accessories">Accessories</option>
        </select>

        {/* STATUS */}
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <option value="new">New Arrival</option>
          <option value="stock">In Stock</option>
          <option value="sold">Sold</option>
          <option value="out">Out of Stock</option>
        </select>

        {/* IMAGE UPLOAD */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

        {/* SUBMIT */}
        <button type="submit">
          Add Product
        </button>

      </form>

      {/* IMAGE PREVIEW */}
      {form.image && (
        <div className="preview">
          <p>Preview:</p>
          <img src={form.image} alt="preview" />
        </div>
      )}

    </div>
  );
}

export default AddProduct;
import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";
import "./EditProduct.css";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { products, updateProduct } = useContext(ProductContext);

  const [form, setForm] = useState({
    name: "",
    price: "",
    brand: "apple",
    status: "stock",
    image: "",
  });

  /* LOAD PRODUCT */
  useEffect(() => {
    const product = products.find((p) => p.id === Number(id));

    if (product) {
      setForm(product);
    }
  }, [id, products]);

  /* HANDLE TEXT INPUT */
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  /* IMAGE UPLOAD (base64) */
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

  /* SAVE CHANGES */
  const handleSubmit = (e) => {
    e.preventDefault();

    updateProduct(Number(id), {
      ...form,
      price: Number(form.price),
    });

    alert("Product updated successfully!");

    navigate("/admin/products");
  };

  return (
    <div className="edit-product">

      <h2>Edit Product</h2>

      <form onSubmit={handleSubmit}>

        {/* NAME */}
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Product Name"
        />

        {/* PRICE */}
        <input
          name="price"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
        />

        {/* BRAND */}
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

        {/* IMAGE PREVIEW */}
        {form.image && (
          <div className="preview">
            <img src={form.image} alt="product" />
          </div>
        )}

        <button type="submit">
          Save Changes
        </button>

      </form>

    </div>
  );
}

export default EditProduct;
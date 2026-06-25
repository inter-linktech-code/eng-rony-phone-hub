import { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

/* 🧠 INITIAL PRODUCTS (YOUR PHONE STORE STARTER DATA) */
const seedProducts = [
  {
    id: 1,
    name: "iPhone X",
    price: 900000,
    brand: "apple",
    series: "X",
    status: "stock",
    image: ""
  },
  {
    id: 2,
    name: "iPhone XR",
    price: 1100000,
    brand: "apple",
    series: "X",
    status: "stock",
    image: ""
  },
  {
    id: 3,
    name: "iPhone 11",
    price: 1300000,
    brand: "apple",
    series: "11",
    status: "stock",
    image: ""
  }
];

function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);

  /* 🔥 SAFE LOAD (prevents broken localStorage crashes) */
  useEffect(() => {
    const saved = localStorage.getItem("products");

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setProducts(parsed);
        } else {
          setProducts(seedProducts);
        }
      } catch (err) {
        console.log("Invalid localStorage data → resetting");
        setProducts(seedProducts);
      }
    } else {
      setProducts(seedProducts);
    }
  }, []);

  /* SAVE TO LOCALSTORAGE */
  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  /* ADD PRODUCT */
  const addProduct = (product) => {
    setProducts((prev) => [
      {
        id: Date.now(),
        ...product
      },
      ...prev
    ]);
  };

  /* UPDATE PRODUCT */
  const updateProduct = (id, updated) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, ...updated } : p
      )
    );
  };

  /* DELETE PRODUCT */
  const deleteProduct = (id) => {
    setProducts((prev) =>
      prev.filter((p) => p.id !== id)
    );
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export default ProductProvider;
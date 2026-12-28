import React from "react";
import ProductCard from "./ProductCard.jsx";
import { useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([
    {
      id: 101,
      name: "Black Hoodie",
      price: 1499,
      category: "Winter Wear",
      inStock: true,
    },
    {
      id: 102,
      name: "Blue Jeans",
      price: 1999,
      category: "Denim",
      inStock: false,
    },
    {
      id: 103,
      name: "White T-Shirt",
      price: 699,
      category: "Casual Wear",
      inStock: true,
    },
    {
      id: 104,
      name: "Leather Jacket",
      price: 3499,
      category: "Winter Wear",
      inStock: false,
    },
  ]);

  const shoes = {
    id: 105,
    name: "Running Shoes",
    price: 2500,
    category: "Footwear",
    inStock: true,
  };

  const hasShoes = products.some((product) => product.id === shoes.id);

  const add = function () {
    setProducts((prev) => [...prev, shoes]);
  };

  const remove = function () {
    setProducts((prev) => {
      return prev.filter((product) => {
        return product.id !== shoes.id;
      });
    });
  };

  const clear = function () {
    setProducts([]);
  };

  function toggleStock(id) {
    setProducts((prev) => {
      return prev.map((product) => {
        if (product.id === id) {
          return {
            ...product,
            inStock: !product.inStock,
          };
        }

        return product;
      });
    });
  }

  return (
    <div>
      <h1>Total Products: {products.length}</h1>
      <h2>In Stock: 2</h2>
      <h2>Out of Stock: 2</h2>

      <button>Apply 10% Discount</button>

      {products.map((product) => {
        return (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
            inStock={product.inStock}
            onToggleStock={() => toggleStock(product.id)}
          />
        );
      })}

      <button onClick={add} disabled={hasShoes}>
        Add Running Shoes
      </button>
      <button onClick={remove} disabled={!hasShoes}>
        Remove Running Shoes
      </button>
      <button onClick={clear} disabled={products.length === 0}>
        Clear Catalogue
      </button>

      {products.length === 0 && <p>No products available.</p>}
    </div>
  );
}

export default App;

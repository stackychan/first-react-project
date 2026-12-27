import React from "react";

function ProductCard({ name, price, category, inStock }) {
  return (
    <div className="product-card">
      <h1>{name}</h1>
      <h2>Price: ₹{price}</h2>
      <h2>{category}</h2>
      <h2>{inStock ? "In Stock" : "Out of Stock"}</h2>
      {price > 1500 ? <h1> Premium ⭐ </h1> : null}
    </div>
  );
}

export default ProductCard;

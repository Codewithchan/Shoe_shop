import React from "react";

// ✅ Import your local product images
import Product1 from "../Images/Product1.png";
import Product2 from "../Images/Product2.webp";
import Product3 from "../Images/Product3.png";
import Product4 from "../Images/Product4.jpg";
import Product5 from "../Images/Product5.png";
import Product6 from "../Images/Product6.jpg";
import Product7 from "../Images/Product7.jpg";
import Product8 from "../Images/Product8.avif";

const products = [
  {
    name: "AirStride X1",
    price: "$39.99",
    description: "Designed for speed and comfort.",
    image: Product1,
    colors: ["#FF6B35", "#2E86AB", "#8D99AE"],
    rating: 4.5,
  },
  {
    name: "FlexRun 300",
    price: "$59.99",
    description: "Lightweight running experience.",
    image: Product2,
    colors: ["#FF3B30", "#1E90FF", "#333"],
    rating: 4,
  },
  {
    name: "Urban Sprint",
    price: "$49.99",
    description: "Perfect for daily urban wear.",
    image: Product3,
    colors: ["#00C49A", "#2F2F2F", "#F2B705"],
    rating: 5,
  },
  {
    name: "TrailRunner",
    price: "$79.99",
    description: "Engineered for outdoor adventures.",
    image: Product4,
    colors: ["#9A031E", "#5F0F40", "#FB8B24"],
    rating: 5,
  },
  {
    name: "SportMax",
    price: "$69.99",
    description: "Comfort meets performance.",
    image: Product5,
    colors: ["#0078FF", "#555", "#F94144"],
    rating: 4.5,
  },
  {
    name: "Classic Air",
    price: "$89.99",
    description: "Timeless look, all-day comfort.",
    image: Product6,
    colors: ["#222", "#888", "#F2B705"],
    rating: 4,
  },
  {
    name: "RoadGrip",
    price: "$99.99",
    description: "Made for tough terrains.",
    image: Product7,
    colors: ["#E63946", "#1D3557", "#F4A261"],
    rating: 5,
  },
  {
    name: "StreetWave",
    price: "$54.99",
    description: "Bold design for casual wear.",
    image: Product8,
    colors: ["#FB5607", "#3A86FF", "#8338EC"],
    rating: 4,
  },
];

const CartSection = () => {
  return (
    <section className="cart-section">
      {/* Header Section */}
      <div className="section-header">
        <h2 className="cart-title">Our Products
</h2>
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {products.map((item, index) => (
          <div key={index} className="product-list">
            <div className="wishlist">
              <i className="far fa-heart"></i>
            </div>

            <img src={item.image} alt={item.name} className="shoe-img" />

            <div className="color-options">
              {item.colors.map((color, i) => (
                <span
                  key={i}
                  className="color-dot"
                  style={{ backgroundColor: color }}
                ></span>
              ))}
            </div>

            <div className="product-info">
              <h3>{item.name}</h3>
              <span className="price">{item.price}</span>
            </div>

            <p className="description">{item.description}</p>

            <div className="reviews">
              {"★".repeat(Math.floor(item.rating))}
              {item.rating % 1 !== 0 ? "½" : ""}
              <span className="review-text">({item.rating})</span>
            </div>

            <button className="add-to-cart">Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CartSection;

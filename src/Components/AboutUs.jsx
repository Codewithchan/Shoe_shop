import React, { useState, useEffect } from "react";

// ✅ Import local images
import About1 from "../Images/About1.jpg";
import About2 from "../Images/About2.webp";
import About3 from "../Images/About3.jpg";

const AboutUs = () => {
  const slides = [
    {
      id: 1,
      image: About1,
      title: "Crafted for Comfort and Style",
      text: "At SoleMate, every pair of shoes is designed with precision, ensuring the perfect balance of comfort, durability, and timeless fashion for your every step.",
    },
    {
      id: 2,
      image: About2,
      title: "Walk Bold, Walk Smart",
      text: "Our shoes are crafted using sustainable materials and cutting-edge technology, giving you performance footwear that’s kind to your feet and the planet.",
    },
    {
      id: 3,
      image: About3,
      title: "Redefining Modern Footwear",
      text: "From urban streets to outdoor adventures, our collections redefine modern footwear with unmatched versatility, innovation, and class.",
    },
  ];

  const [current, setCurrent] = useState(0);

  // ⏳ Slow carousel (every 9 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 9000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="about-container">
      <h1 className="about-title">About Us</h1>

      <div className="about-wrapper">
        {slides.map((slide, index) => (
          <div
            className={`about-slide ${index === current ? "active" : ""}`}
            key={slide.id}
          >
            {/* LEFT IMAGE */}
            <div className="about-left">
              <div className="image-frame">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="pixelated-image"
                />
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className="about-right">
              <h2>{slide.title}</h2>
              <p>{slide.text}</p>
              <button className="explore-btn">Explore Us</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutUs;

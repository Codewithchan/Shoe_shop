import React, { useEffect, useRef } from "react";

// ✅ Import your banner images
import Banner1 from "../Images/Banner1.png";
import Banner2 from "../Images/Banner2.png";
import Banner3 from "../Images/Banner3.png";
import Banner4 from "../Images/Banner4.png";
import Banner5 from "../Images/Banner5.png";
import Banner6 from "../Images/Banner6.png";

const ShoeDealsBanner = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    let scrollAmount = 0;

    const autoScroll = () => {
      if (scrollContainer) {
        scrollAmount += 1; // speed
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0;
        }
        scrollContainer.scrollLeft = scrollAmount;
      }
    };

    const interval = setInterval(autoScroll, 30); // autoplay speed
    return () => clearInterval(interval);
  }, []);

  const banners = [
    { id: 1, title: "LIMITED TIME OFFER", subtitle: "MEN'S RUNNING SHOES", price: "$129", offer: "SAVE 30%", img: Banner1 },
    { id: 2, title: "TRENDING NOW", subtitle: "WOMEN'S TRAINERS", price: "$149", offer: "NEW ARRIVAL", img: Banner2 },
    { id: 3, title: "EXCLUSIVE DEAL", subtitle: "SPORTS SNEAKERS", price: "$99", offer: "FLASH SALE", img: Banner3 },
    { id: 4, title: "HOT PICKS", subtitle: "KIDS’ COOL SHOES", price: "$89", offer: "SUMMER SALE", img: Banner4 },
    { id: 5, title: "TREND ALERT", subtitle: "CASUAL SLIP-ONS", price: "$79", offer: "LIMITED EDITION", img: Banner5 },
    { id: 6, title: "NEW COLLECTION", subtitle: "STREETWEAR KICKS", price: "$119", offer: "LIMITED STOCK", img: Banner6 },
  ];

  const scrollBanners = [...banners, ...banners];

  return (
    <section className="shoe-banner-section">
      {/* ✅ Section Header */}
      <div className="banner-header">
        <h2>Brands of</h2>
        <h1>Products</h1>

        {/* ✅ Shop Now Button */}
        <a href="/shop" className="shop-now-btn">
          Shop Now <span className="arrow">→</span>
        </a>
      </div>

      {/* ✅ Horizontal Carousel AutoScroll */}
      <div className="banner-carousel" ref={scrollRef}>
        <div className="banner-track">
          {scrollBanners.map((item, index) => (
            <div key={index} className="banner-card">
              <div className="banner-text">
                <h3>{item.title}</h3>
                <h2>{item.subtitle}</h2>
                <p>
                  from <span className="price">{item.price}</span> — <span className="offer">{item.offer}</span>
                </p>
              </div>
              <div className="banner-img">
                <img src={item.img} alt={item.subtitle} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShoeDealsBanner;

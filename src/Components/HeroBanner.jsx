import React from "react";
import Carousel from "react-multi-carousel";
import Marquee from "react-fast-marquee";
import "react-multi-carousel/lib/styles.css";

// Import your videos
import heroVideo1 from "../Images/Hero1.mp4";
import heroVideo2 from "../Images/Hero2.mp4";

// Example product images or names
import product1 from "../Images/Adidas.jpg";
import product2 from "../Images/Bata.png";
import product3 from "../Images/Fila.png";
import product4 from "../Images/Louis Philippe.png";
import product5 from "../Images/NB.gif";
import product6 from "../Images/Nike.jpg";
import product7 from "../Images/Puma.png";
import product8 from "../Images/Red Tape.png";
import product9 from "../Images/Reebok.jpg";

const HeroBanner = () => {
  // Responsive breakpoints
  const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 1 },
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 1 },
    tablet: { breakpoint: { max: 1024, min: 464 }, items: 1 },
    mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
  };

  const videos = [heroVideo1, heroVideo2];

  const products = [
    { id: 1, img: product1, name: "Adidas" },
    { id: 2, img: product2, name: "Bata" },
    { id: 3, img: product3, name: "Fila" },
    { id: 4, img: product4, name: "Louis Philippe" },
    { id: 5, img: product5, name: "NB" },
    { id: 6, img: product6, name: "Nike" },
    { id: 7, img: product7, name: "Puma" },
    { id: 8, img: product8, name: "Red Tape" },
    { id: 9, img: product9, name: "Reebok" },
  ];

  const scrollSpeed = 70; // control the marquee scroll velocity

  return (
    <><><br /></><br></br>
      <section className="hero-banner">
        {/* ---- HERO VIDEO CAROUSEL ---- */}
        <Carousel
          responsive={responsive}
          autoPlay
          autoPlaySpeed={5000}
          infinite
          arrows={false}
          showDots
          swipeable
          draggable
          keyBoardControl
          customTransition="opacity 1s ease-in-out"
          transitionDuration={1000}
          containerClass="carousel-container"
          itemClass="carousel-fade-item"
        >
          {videos.map((video, index) => (
            <div className="hero-slide fade-slide" key={index}>
              <video className="hero-video" autoPlay muted loop playsInline>
                <source src={video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          ))}
        </Carousel>
      </section>
      

      {/* ---- PRODUCT MARQUEE SCROLLER ---- */}
      <div className="product-marquee-wrapper">
        <br></br>
        <h1 style={{color: "black", fontSize: "40px"}}>Top Brands</h1>
        <br>
        </br>
        <p style={{color: "black", fontSize: "20px"}}>Walk bold, live loud 🚀<br></br>
           Where fashion meets comfort — one step ahead 👟.</p> 
        {/* Ascending Order (Left to Right) */}
        <br></br><br></br>
        <Marquee
          speed={scrollSpeed}
          gradient={false}
          direction="left"
          pauseOnHover
          className="product-marquee"
        >
          {products.map((p) => (
            <div className="product-card shine-border" key={p.id}>
              <img src={p.img} alt={p.name} />
              <span>{p.name}</span>
            </div>
          ))}
        </Marquee>

        {/* Descending Order (Right to Left) */}
        <Marquee
          speed={scrollSpeed}
          gradient={false}
          direction="right"
          pauseOnHover
          className="product-marquee reverse"
        >
          {[...products].reverse().map((p) => (
            <div className="product-card shine-border" key={p.id}>
              <img src={p.img} alt={p.name} />
              <span>{p.name}</span>
            </div>
          ))}
        </Marquee>
      </div>
    </>
  );
};

export default HeroBanner;

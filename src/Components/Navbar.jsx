import React, { useState } from "react";
import { FiSearch, FiHeart, FiShoppingCart } from "react-icons/fi";
import { TbUserCircle } from "react-icons/tb";
import { IoMdClose } from "react-icons/io";
import logo from "../Images/Stepup logo.png";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartCount] = useState(0);
  const [favCount] = useState(0);
  const [showAuthPopup, setShowAuthPopup] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleSearch = () => setSearchOpen(!searchOpen);
  const toggleAuthPopup = () => setShowAuthPopup(!showAuthPopup);
  const toggleCart = () => setCartOpen(!cartOpen);

  // Menu items with dropdowns
  const menuItems = [
    {
      title: "Men",
      dropdown: ["Sneakers", "Running Shoes", "Casual Shoes", "Formal Shoes", "Boots"],
    },
    {
      title: "Women",
      dropdown: ["Heels", "Flats", "Sneakers"],
    },
    {
      title: "Kids",
      dropdown: ["Boys Shoes", "Girls Shoes"],
    },
    {
      title: "Categories",
      dropdown: ["Sports", "Casual", "Formal"],
    },
    {
      title: "Brands",
      dropdown: ["Adidas","Bata" ,"Fila", "Louis Philippe", "NB", "Nike", "Puma", "Red Tape", "Ree" ],
    },
  ];

  return (
    <>
      <header className={`navbar ${menuOpen ? "menu-open" : ""}`}>
        <div className="nav-container">
          {/* Left: Logo */}
          <div className="nav-logo">
            <a href="/">
              <img src={logo} alt="StepUp Logo" />
            </a>
          </div>

          {/* Center: Menu */}
          <nav className={`nav-menu ${menuOpen ? "active" : ""}`}>
            <ul>
              {menuItems.map((item, idx) => (
                <li
                  key={idx}
                  className="dropdown"
                  onMouseEnter={() => setActiveDropdown(idx)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a href={`#${item.title.toLowerCase()}`}>{item.title}</a>
                  {activeDropdown === idx && item.dropdown && (
                    <div className="dropdown-menu">
                      {item.dropdown.map((subItem, i) => (
                        <a key={i} href={`#${subItem.toLowerCase().replace(" ", "-")}`} className="dropdown-item">
                          {subItem}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Icons */}
          <div className="nav-actions">
            <button className="nav-icon" onClick={toggleSearch}>
              <FiSearch />
            </button>

            <div className="nav-icon-wrapper">
              <button className="nav-icon">
                <FiHeart />
              </button>
              <span className="badge">{favCount}</span>
            </div>

            <div className="nav-icon-wrapper">
              <button className="nav-icon" onClick={toggleCart}>
                <FiShoppingCart />
              </button>
              <span className="badge">{cartCount}</span>
            </div>

            <button className="nav-icon user-icon" onClick={toggleAuthPopup}>
              <TbUserCircle />
            </button>

            {/* Mobile Menu */}
            <button
              className={`nav-toggle ${menuOpen ? "active" : ""}`}
              onClick={toggleMenu}
            >
              <span className="hamburger"></span>
            </button>
          </div>
        </div>

        {/* Search Input */}
        {searchOpen && (
          <div className="search-bar-container">
            <input
              type="text"
              className="search-bar-input"
              placeholder="Search for shoes, brands, or categories..."
            />
            <button className="search-close" onClick={toggleSearch}>
              <IoMdClose />
            </button>
          </div>
        )}
      </header>

      {/* Cart Sidebar */}
      {cartOpen && (
        <div className="cart-sidebar-overlay" onClick={toggleCart}>
          <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={toggleCart}>
              <IoMdClose />
            </button>
            <h2>Your Cart</h2>
            <p className="empty-cart">Your cart is empty 🛍️</p>
          </div>
        </div>
      )}

      {/* Auth Popup */}
      {showAuthPopup && (
        <div className="auth-popup-overlay" onClick={toggleAuthPopup}>
          <div className="auth-card" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={toggleAuthPopup}>
              <IoMdClose />
            </button>

            <h2>{isLogin ? "Welcome Back 👟" : "Join StepUp Family 💫"}</h2>
            <p>
              {isLogin
                ? "Sign in to continue your journey"
                : "Create an account to explore more"}
            </p>

            <form className="auth-form">
              {!isLogin && <input type="text" placeholder="Full Name" required />}
              <input type="email" placeholder="Email" required />
              <input type="password" placeholder="Password" required />
              <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>
            </form>

            <div className="auth-toggle">
              {isLogin ? (
                <p>
                  Don’t have an account?{" "}
                  <span onClick={() => setIsLogin(false)}>Sign Up</span>
                </p>
              ) : (
                <p>
                  Already have an account?{" "}
                  <span onClick={() => setIsLogin(true)}>Login</span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;

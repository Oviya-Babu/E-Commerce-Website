import { useState } from "react";
import { motion } from "framer-motion";
import "./Footer.css";

function Footer(){
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <h4>ShopSphere</h4>
          <p>Modern essentials, delivered with care.</p>
          <div className="social-links">
            <a href="#" aria-label="Instagram">📱</a>
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
          </div>
        </div>

        <div className="footer-col">
          <h5>Shop</h5>
          <ul>
            <li><a href="/products">New Arrivals</a></li>
            <li><a href="/products">Electronics</a></li>
            <li><a href="/products">Fashion</a></li>
            <li><a href="/products">Home & Living</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>Support</h5>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Shipping & Returns</a></li>
            <li><a href="#">Warranty</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-col newsletter">
          <h5>Stay Updated</h5>
          <p>Get the latest deals and new arrivals delivered to your inbox.</p>
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="subscribe-btn">
              {subscribed ? "✓" : "Subscribe"}
            </button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 ShopSphere. All rights reserved.</p>
        <div className="payment-methods">
          <span>💳</span> <span>🅿️</span> <span>💰</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer;

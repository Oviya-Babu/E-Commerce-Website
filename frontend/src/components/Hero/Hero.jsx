import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiShield, FiTruck, FiZap } from "react-icons/fi";
import SmartImage from "../SmartImage/SmartImage";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero vibrant-hero">
      <div className="hero-overlay" />
      <div className="hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, type: "spring" }}
        >
          <motion.p
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            New season collection
          </motion.p>
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Shop smarter for products you'll love
          </motion.h1>
          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Curated essentials, trending accessories, and everyday tech. Free shipping on orders over Rs. 5,000.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Link to="/products" className="primary-button">
              Shop Products <FiArrowRight style={{ marginLeft: 6 }} />
            </Link>
            <Link to="/cart" className="secondary-button">
              View Cart
            </Link>
          </motion.div>

          <div className="hero-perks" aria-label="Store benefits">
            <span><FiTruck /> Fast delivery</span>
            <span><FiShield /> Secure checkout</span>
            <span><FiZap /> Fresh deals</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <SmartImage
            src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1200&q=80"
            alt="Premium products showcase"
            fallbackLabel="Premium products"
            loading="eager"
          />
          <div className="hero-badge">
            <span>Fresh Deals</span>
            <strong>Up to 40% off</strong>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;

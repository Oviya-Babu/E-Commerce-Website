import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";
import "./Navbar.css";

function Navbar({ cartCount, currentUser, onToggleCart }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  return (
    <header className="navbar modern">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <motion.span initial={{ scale: 0.95 }} animate={{ scale: 1 }} transition={{ duration: 0.25 }}>
            ShopSphere
          </motion.span>
        </Link>

        <div className="navbar-center">
          <div className="search">
            <FiSearch className="search-icon" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products, categories..." />
          </div>
        </div>

        <nav className="desktop-nav">
          <button className="icon-btn" aria-label="Open cart" onClick={onToggleCart}>
            <FiShoppingCart />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          <Link to="/profile" className="icon-btn" aria-label="Profile">
            <FiUser />
          </Link>
        </nav>

        <button className="mobile-toggle" aria-label="Toggle menu" onClick={() => setOpen((v) => !v)}>
          <div className={`hamburger ${open ? "open" : ""}`} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mobile-nav">
            {currentUser && <NavLink to="/">Home</NavLink>}
            {currentUser && <NavLink to="/products">Products</NavLink>}
            {currentUser && <NavLink to="/cart">Cart {cartCount > 0 && `(${cartCount})`}</NavLink>}
            {!currentUser && <NavLink to="/login">Login</NavLink>}
            {!currentUser && <NavLink to="/register">Register</NavLink>}
            {currentUser && <NavLink to="/profile">Profile</NavLink>}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;

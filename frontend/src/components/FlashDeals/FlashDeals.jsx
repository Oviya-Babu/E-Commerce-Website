import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiZap } from "react-icons/fi";
import { products } from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";
import "./FlashDeals.css";

function FlashDeals() {
  const [secsLeft, setSecsLeft] = useState(3600);
  const dealProducts = products.slice(6, 9);

  useEffect(() => {
    const timer = setInterval(() => setSecsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  const hrs = Math.floor(secsLeft / 3600);
  const mins = Math.floor((secsLeft % 3600) / 60);
  const secs = secsLeft % 60;

  return (
    <section className="flash-deals">
      <div className="container">
        <motion.div
          className="flash-head"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2><FiZap /> Flash Deals</h2>
          <div className="countdown">
            Ends in: {hrs}:{String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </div>
        </motion.div>
        <motion.div
          className="deals-grid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {dealProducts.map((product) => (
            <ProductCard key={product.id} product={{ ...product, _id: product.id }} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default FlashDeals;

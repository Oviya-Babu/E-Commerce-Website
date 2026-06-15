import { motion } from "framer-motion";
import "./TrustStrip.css";

const items = [
  { title: "Free shipping", text: "On orders over Rs. 5000", icon: "🚚" },
  { title: "Secure payment", text: "Encrypted checkout", icon: "🔒" },
  { title: "Easy returns", text: "30-day return window", icon: "↩️" },
  { title: "24/7 support", text: "We're here to help", icon: "💬" },
];

function TrustStrip() {
  return (
    <section className="trust-strip">
      <motion.div 
        className="trust-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ staggerChildren: 0.1 }}
      >
        {items.map((item, i) => (
          <motion.article 
            key={item.title} 
            className="trust-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <span className="trust-icon">{item.icon}</span>
            <strong>{item.title}</strong>
            <span>{item.text}</span>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

export default TrustStrip;

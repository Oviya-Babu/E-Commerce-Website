import { useState } from "react";
import { motion } from "framer-motion";
import "./Newsletter.css";

function Newsletter(){
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <section className="newsletter">
      <div className="container">
        <motion.div
          className="newsletter-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="newsletter-content">
            <h3>Join the ShopSphere Club</h3>
            <p>Get exclusive deals, early access to new products, and style inspiration delivered to your inbox.</p>
          </div>
          <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); setSubscribed(true); setEmail(""); }}>
            <input 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="subscribe-btn">
              {subscribed ? "✓ Subscribed" : "Subscribe"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

export default Newsletter;

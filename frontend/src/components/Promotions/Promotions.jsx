import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SmartImage from "../SmartImage/SmartImage";
import "./Promotions.css";

const slides = [
  {
    id: 1,
    title: "Limited Time: Summer Sale",
    subtitle: "Up to 50% off selected items",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1400&q=80",
    cta: "Sneakers, bags and activewear",
  },
  {
    id: 2,
    title: "New Arrivals",
    subtitle: "Fresh tech and lifestyle picks",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1400&q=80",
    cta: "Phones, audio and smart devices",
  },
  {
    id: 3,
    title: "Daily Deals",
    subtitle: "Handpicked offers every day",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1400&q=80",
    cta: "Deals refreshed every hour",
  },
];

function Promotions() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="promotions">
      <div className="promo-stage">
        {slides.map((slide, i) => (
          <motion.div
            key={slide.id}
            className={`promo-slide ${i === index ? "active" : ""}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: i === index ? 1 : 0 }}
            transition={{ duration: 0.6 }}
          >
            <SmartImage src={slide.image} alt={slide.title} fallbackLabel={slide.title} />
            <div className="promo-overlay">
              <p className="promo-sub">{slide.subtitle}</p>
              <h2 className="promo-title">{slide.title}</h2>
              <span className="promo-cta">{slide.cta}</span>
            </div>
          </motion.div>
        ))}

        <div className="promo-dots" aria-hidden="true">
          {slides.map((slide, i) => (
            <span key={slide.id} className={i === index ? "active" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Promotions;

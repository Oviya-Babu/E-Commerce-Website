import { motion } from "framer-motion";
import SmartImage from "../SmartImage/SmartImage";
import "./Testimonials.css";

const testimonials = [
  { id: 1, name: "Alex Johnson", text: "Great products and fast delivery! The quality exceeded my expectations.", image: "https://images.unsplash.com/photo-1507003211169-0a1cd7bce66f?auto=format&fit=crop&w=200&q=80" },
  { id: 2, name: "Priya Sharma", text: "Loved the design and easy checkout. Will definitely shop again!", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" },
  { id: 3, name: "Jordan Lee", text: "Customer support was very helpful and resolved my issue quickly.", image: "https://images.unsplash.com/photo-1500645911574-0f22b63f7b5f?auto=format&fit=crop&w=200&q=80" },
  { id: 4, name: "Maria Garcia", text: "The best online shopping experience I've had. Highly recommended!", image: "https://images.unsplash.com/photo-1487412720502-b5e7bfc7c7f8?auto=format&fit=crop&w=200&q=80" },
  { id: 5, name: "David Chen", text: "Quality products at great prices. Fast shipping all the way to Singapore.", image: "https://images.unsplash.com/photo-1539571381476-d0a8dd27f1c9?auto=format&fit=crop&w=200&q=80" },
  { id: 6, name: "Sarah Wilson", text: "Amazing customer service. They went above and beyond to help me.", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=200&q=80" },
];

function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <p>Happy Customers</p>
          <h2>What people are saying</h2>
        </div>
        <motion.div
          className="test-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {testimonials.map((testimonial) => (
            <motion.blockquote
              key={testimonial.id}
              className="test-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <SmartImage
                src={testimonial.image}
                alt={testimonial.name}
                fallbackLabel={testimonial.name}
                className="test-avatar"
              />
              <p>"{testimonial.text}"</p>
              <footer>- {testimonial.name}</footer>
            </motion.blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonials;

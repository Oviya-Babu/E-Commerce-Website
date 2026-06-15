import { motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import SmartImage from "../SmartImage/SmartImage";
import "./MiniCart.css";

function MiniCart({ open, onClose, items, onIncrease, onDecrease, onRemove, onGoToCart }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <motion.aside
      className="mini-cart"
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: open ? 0 : 300, opacity: open ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
    >
      <div className="mini-cart-header">
        <h3>Your Cart</h3>
        <button aria-label="Close" className="icon-btn" onClick={onClose}><FiX /></button>
      </div>

      <div className="mini-cart-body">
        {items.length === 0 && <p className="empty">No items yet</p>}

        {items.map((item) => (
          <div className="mini-item" key={item._id || item.id}>
            <SmartImage src={item.image} alt={item.name} fallbackLabel={item.name} />
            <div className="mini-item-info">
              <div className="mini-title">{item.name}</div>
              <div className="mini-qty">{item.quantity} x Rs. {item.price}</div>
            </div>
            <div className="mini-actions">
              <button onClick={() => onIncrease(item._id || item.id)}>+</button>
              <button onClick={() => onDecrease(item._id || item.id)}>-</button>
              <button className="remove" onClick={() => onRemove(item._id || item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mini-cart-footer">
        <div className="subtotal">
          <span>Subtotal</span>
          <strong>Rs. {total}</strong>
        </div>
        <div className="mini-actions-row">
          <button className="secondary-button" onClick={onGoToCart}>View Cart</button>
          <button className="primary-button" onClick={onClose}>Checkout</button>
        </div>
      </div>
    </motion.aside>
  );
}

export default MiniCart;

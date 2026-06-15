import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiX } from "react-icons/fi";
import api from "../api/api";
import SmartImage from "../components/SmartImage/SmartImage";
import "./Cart.css";

function Cart({ cartItems, onIncrease, onDecrease, onRemove, onClearCart }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  async function handleCheckout() {
    setMessage("");
    setError("");
    setPlacingOrder(true);

    try {
      const orderItems = cartItems.map((item) => ({
        product: item._id,
        name: item.name,
        image: item.image,
        price: item.price,
        quantity: item.quantity,
      }));

      await api.post("/orders", {
        items: orderItems,
        totalPrice,
      });

      onClearCart();
      setMessage("Order placed successfully.");
    } catch (err) {
      setError("Order could not be placed. Please try again.");
    } finally {
      setPlacingOrder(false);
    }
  }

  if (cartItems.length === 0) {
    return (
      <section className="empty-cart enhanced-empty">
        <button className="cart-close-button" type="button" aria-label="Close cart" onClick={() => navigate(-1)}>
          <FiX />
        </button>
        <h1>Your cart is empty</h1>
        <p>Start exploring products and add something you like.</p>
        <div className="empty-actions">
          <a href="/products" className="primary-button">
            Shop Products
          </a>
        </div>
        {message && <p className="success-message">{message}</p>}
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-page-head">
        <div className="section-header">
          <p>Your Cart</p>
          <h1>Shopping Cart</h1>
        </div>
        <button className="cart-close-button" type="button" aria-label="Close cart" onClick={() => navigate(-1)}>
          <FiX />
        </button>
      </div>

      <div className="cart-layout enhanced">
        <div className="cart-items">
          {cartItems.map((item) => (
            <article className="cart-item modern" key={item._id}>
              <SmartImage src={item.image} alt={item.name} fallbackLabel={item.name} />

              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>Rs. {item.price} x {item.quantity}</p>

                <div className="quantity-controls">
                  <button onClick={() => onDecrease(item._id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onIncrease(item._id)}>+</button>
                </div>
              </div>

              <div className="cart-item-actions">
                <strong>Rs. {item.price * item.quantity}</strong>
                <button
                  className="remove-button"
                  onClick={() => onRemove(item._id)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="cart-summary enhanced">
          <h2>Order Summary</h2>
          <p>Total Items: {totalQuantity}</p>
          <h3>Total: Rs. {totalPrice}</h3>
          {error && <p className="form-error">{error}</p>}
          <button
            className="primary-button"
            onClick={handleCheckout}
            disabled={placingOrder}
          >
            {placingOrder ? "Placing Order..." : "Checkout"}
          </button>
        </aside>
      </div>

      {message && <p className="success-message centered">{message}</p>} 
    </section>
  );
}

export default Cart;

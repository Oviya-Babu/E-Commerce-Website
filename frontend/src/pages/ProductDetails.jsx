import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import api from "../api/api";
import { products as localProducts } from "../data/products";
import SmartImage from "../components/SmartImage/SmartImage";
import "../components/ProductCard/ProductCard.css";
import "./ProductDetails.css";

function ProductDetails({ onAddToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data.product);
        setError("");
      } catch (err) {
        const fallbackProduct = localProducts.find((item) => String(item.id) === String(id));
        if (fallbackProduct) {
          setProduct({ ...fallbackProduct, _id: fallbackProduct.id });
          setError("");
        } else {
          setError("Product not found.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  function handleAddToCart() {
    onAddToCart(product, quantity);
    setMessage(`Added ${quantity} item(s) to cart`);
  }

  if (loading) return <p className="status-message">Loading product...</p>;

  if (error || !product) {
    return (
      <section className="empty-cart">
        <h1>Product not found</h1>
        <p>This item may have been removed.</p>
        <Link to="/products" className="primary-button">
          Back to Products
        </Link>
      </section>
    );
  }

  const images = product.images && product.images.length > 0 ? product.images : [product.image];

  return (
    <section className="product-details enhanced">
      <div className="product-gallery">
        <div className="gallery-main">
          <motion.div
            key={images[activeImage]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
          >
            <SmartImage
              src={images[activeImage]}
              alt={product.name}
              fallbackLabel={product.name}
            />
          </motion.div>
        </div>

        <div className="gallery-thumbs">
          {images.map((img, idx) => (
            <button
              key={img || idx}
              className={`thumb ${idx === activeImage ? "active" : ""}`}
              onClick={() => setActiveImage(idx)}
              type="button"
            >
              <SmartImage src={img} alt={`${product.name} ${idx + 1}`} fallbackLabel={product.name} />
            </button>
          ))}
        </div>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="product-desc">{product.description}</p>
        <h2 className="product-price">Rs. {Number(product.price || 0).toLocaleString("en-IN")}</h2>
        <p>Rating: {product.rating || 4.5} / 5</p>
        <p>Stock: {product.stock ?? "Available"}</p>

        <div className="quantity-row">
          <label>Quantity</label>
          <div className="qty-controls">
            <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
            />
            <button type="button" onClick={() => setQuantity((q) => q + 1)}>+</button>
          </div>
        </div>

        <div className="action-row">
          <button className="primary-button" onClick={handleAddToCart}>
            Add {quantity} to Cart
          </button>
          <Link to="/cart" className="secondary-button">
            Go to Cart
          </Link>
        </div>

        {message && <p className="success-message">{message}</p>}
        {product.reviews && product.reviews.length > 0 && (
          <div className="reviews-panel">
            <h3>Customer Reviews</h3>
            {product.reviews.slice().reverse().map((review, idx) => (
              <article key={idx} className="review-item">
                <div className="review-head">
                  <strong>{review.name || "Anonymous"}</strong>
                  <span>Rating {review.rating}</span>
                </div>
                <p className="review-comment">{review.comment}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductDetails;

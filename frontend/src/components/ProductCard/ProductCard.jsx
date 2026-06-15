import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiEye, FiHeart, FiShoppingBag, FiStar } from "react-icons/fi";
import SmartImage from "../SmartImage/SmartImage";
import "./ProductCard.css";

function ProductCard({ product }) {
  const price = Number(product.price || 0).toLocaleString("en-IN");
  const productId = product._id || product.id;

  return (
    <motion.article
      className="product-card modern"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="product-image-wrap">
        <SmartImage
          src={product.image}
          alt={product.name}
          fallbackLabel={product.name}
          className="product-card-image"
        />
        <button className="wishlist-button" type="button" aria-label={`Save ${product.name}`}>
          <FiHeart />
        </button>
        <div className="product-quick">
          <Link to={`/products/${productId}`} className="view-link">
            <FiEye /> View
          </Link>
        </div>
      </div>

      <div className="product-card-content">
        <p className="product-category">{product.category}</p>
        <h3 className="product-title">{product.name}</h3>

        <div className="product-card-row">
          <span className="product-price">Rs. {price}</span>
          <span className="product-rating"><FiStar /> {product.rating || 4.5}</span>
        </div>

        <Link to={`/products/${productId}`} className="product-card-button">
          <FiShoppingBag /> View Details
        </Link>
      </div>
    </motion.article>
  );
}

export default ProductCard;

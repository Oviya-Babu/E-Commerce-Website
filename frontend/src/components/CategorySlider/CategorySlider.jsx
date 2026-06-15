import { FiCamera, FiHome, FiMonitor, FiShoppingBag, FiTruck, FiWatch } from "react-icons/fi";
import SmartImage from "../SmartImage/SmartImage";
import "./CategorySlider.css";

const categories = [
  { id: 1, name: "Electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=80", Icon: FiMonitor, tag: "Gadgets" },
  { id: 2, name: "Fashion", image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=80", Icon: FiShoppingBag, tag: "New drops" },
  { id: 3, name: "Home", image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80", Icon: FiHome, tag: "Decor" },
  { id: 4, name: "Fitness", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80", Icon: FiWatch, tag: "Active gear" },
  { id: 5, name: "Accessories", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80", Icon: FiCamera, tag: "Finishing touch" },
  { id: 6, name: "Travel", image: "https://images.unsplash.com/photo-1553531384-cc64ac80f931?auto=format&fit=crop&w=900&q=80", Icon: FiTruck, tag: "Weekend ready" },
];

function CategorySlider() {
  return (
    <section className="category-slider">
      <div className="section-header category-heading">
        <p>Shop by category</p>
        <h2>Browse curated departments</h2>
      </div>

      <div className="category-inner">
        {categories.map((category) => (
          <article key={category.id} className="category-card">
            <SmartImage
              src={category.image}
              alt={category.name}
              fallbackLabel={category.name}
            />
            <div className="category-label">
              <category.Icon />
              <span>{category.name}</span>
              <small>{category.tag}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CategorySlider;

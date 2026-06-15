import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import "./FilterBar.css";

function FilterBar({ categories = [], onSearch, onCategory, onSort }) {
  const [q, setQ] = useState("");

  function handleSearch(e) {
    e.preventDefault();
    onSearch(q);
  }

  return (
    <form className="filter-bar" onSubmit={handleSearch}>
      <div className="search-wrapper">
        <FiSearch className="search-icon" />
        <input 
          className="filter-search" 
          value={q} 
          onChange={(e) => setQ(e.target.value)} 
          placeholder="Search products, brands, categories..." 
        />
      </div>

      <select onChange={(e) => onCategory(e.target.value)} defaultValue="">
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select onChange={(e) => onSort(e.target.value)} defaultValue="">
        <option value="">Sort: Featured</option>
        <option value="price-asc">Price: Low → High</option>
        <option value="price-desc">Price: High → Low</option>
        <option value="rating">Top Rated</option>
      </select>

      <button className="apply-btn" type="submit">Search</button>
    </form>
  );
}

export default FilterBar;

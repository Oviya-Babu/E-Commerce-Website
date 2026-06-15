import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard/ProductCard";
import SkeletonCard from "../components/Skeleton/SkeletonCard";
import api from "../api/api";
import FilterBar from "../components/Filters/FilterBar";
import Pagination from "../components/Pagination/Pagination";
import { products as localProducts } from "../data/products";

function normalizeProduct(product) {
  return { ...product, _id: product._id || product.id };
}

function getLocalProducts({ search, category, sort, page, limit }) {
  const query = search.trim().toLowerCase();
  let items = localProducts.map(normalizeProduct);

  if (query) {
    items = items.filter((product) =>
      [product.name, product.category, product.description].some((value) =>
        String(value || "").toLowerCase().includes(query)
      )
    );
  }

  if (category) {
    items = items.filter((product) => product.category === category);
  }

  if (sort === "price-asc") items = [...items].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") items = [...items].sort((a, b) => b.price - a.price);
  if (sort === "rating") items = [...items].sort((a, b) => (b.rating || 0) - (a.rating || 0));

  const total = items.length;
  const pages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, pages);
  const start = (safePage - 1) * limit;

  return {
    products: items.slice(start, start + limit),
    page: safePage,
    pages,
    total,
  };
}

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [usingLocalCatalog, setUsingLocalCatalog] = useState(false);

  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit] = useState(12);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();
        if (search) params.set("search", search);
        if (category) params.set("category", category);
        if (sort) params.set("sort", sort);
        params.set("page", page);
        params.set("limit", limit);

        const response = await api.get(`/products?${params.toString()}`);

        setProducts((response.data.products || []).map(normalizeProduct));
        setPage(response.data.page || 1);
        setPages(response.data.pages || 1);
        setTotal(response.data.total || 0);
        setUsingLocalCatalog(false);
      } catch (err) {
        const fallback = getLocalProducts({ search, category, sort, page, limit });
        setProducts(fallback.products);
        setPage(fallback.page);
        setPages(fallback.pages);
        setTotal(fallback.total);
        setUsingLocalCatalog(true);
        setError("");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [search, category, sort, page, limit]);

  const categories = Array.from(new Set(localProducts.map((product) => product.category))).slice(0, 8);

  return (
    <section>
      <div className="section-header">
        <p>Our Collection</p>
        <h1>Featured Products</h1>
      </div>

      <div className="container">
        <FilterBar
          categories={categories}
          onSearch={(query) => {
            setSearch(query);
            setPage(1);
          }}
          onCategory={(nextCategory) => {
            setCategory(nextCategory);
            setPage(1);
          }}
          onSort={(nextSort) => {
            setSort(nextSort);
            setPage(1);
          }}
        />

        {error && <p className="form-error">{error}</p>}
        {usingLocalCatalog && (
          <p className="catalog-note">
            Showing the built-in storefront catalog while the backend is unavailable.
          </p>
        )}

        {loading && (
          <div className="products-grid">
            {Array.from({ length: 8 }).map((_, idx) => (
              <SkeletonCard key={idx} />
            ))}
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="empty-cart">
            <h1>No products found</h1>
            <p>Try changing filters or search criteria.</p>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <>
            <div className="collection-meta">
              <span>{total} products</span>
              <span>Curated for fast browsing</span>
            </div>
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product._id || product.id} product={normalizeProduct(product)} />
              ))}
            </div>

            <Pagination page={page} pages={pages} onChange={(nextPage) => setPage(nextPage)} />
          </>
        )}
      </div>
    </section>
  );
}

export default Products;

import { useState, useEffect } from "react";
import FilterSidebar from "../components/FilterSidebar";
import ProductGrid from "../components/ProductGrid";

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: "All",
    priceRange: "All Prices",
  });

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = (product) => {
    // apna CartContext ka addToCart call yahan
  };

  const filteredProducts = products.filter((p) => {
    const catOk =
      filters.category === "All" ||
      p.category.toLowerCase() === filters.category.toLowerCase();

    const priceOk =
      filters.priceRange === "All Prices" ||
      (filters.priceRange === "Under $100" && p.price < 100) ||
      (filters.priceRange === "$100 - $200" && p.price >= 100 && p.price <= 200) ||
      (filters.priceRange === "$200+" && p.price > 200);

    return catOk && priceOk;
  });

  return (
    <div className="flex bg-black min-h-screen">
      <FilterSidebar onFilterChange={setFilters} />
      <div className="flex-1">
        {loading ? (
          <p className="text-zinc-500 text-center py-20">Loading products...</p>
        ) : (
          <ProductGrid products={filteredProducts} onAddToCart={handleAddToCart} />
        )}
      </div>
    </div>
  );
}
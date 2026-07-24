import ProductCard from "./../components/ProductCard";
import axios from "axios";
import { useEffect, useState } from "react";

const Shop = () => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);

  let getProductsData = async () => {
    setLoading(true);
    try {
      let res = await axios.get("https://fakestoreapi.com/products");
      setProduct(res.data);
      console.log("rendering data");
    } catch (error) {
      console.log("Error in fetching Api", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getProductsData();
  }, []);

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Dashboard header */}
        <div className="mb-8">
          <h1 className="text-white text-2xl md:text-3xl font-bold mb-1">
            All Products
          </h1>
          <p className="text-zinc-500 text-sm">{product.length} Products Found</p>
        </div>

        {/* Search bar */}
        <div className="mb-6 relative">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            name="text"
            placeholder="Search products..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-3.5 pl-12 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-orange-600"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-zinc-900 border border-zinc-800 p-5 shadow-sm mb-8">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Category
            </label>
            <select className="w-56 rounded-xl border border-zinc-800 bg-black px-4 py-3 text-sm text-white outline-none transition hover:border-zinc-600 focus:border-orange-600">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Clothing</option>
              <option>Furniture</option>
              <option>Home</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Sort By
            </label>
            <select className="w-56 rounded-xl border border-zinc-800 bg-black px-4 py-3 text-sm text-white outline-none transition hover:border-zinc-600 focus:border-orange-600">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Top Rated</option>
            </select>
          </div>
        </div>

        {/* Products grid */}
        {loading ? (
          <p className="text-white text-center">Loading products...</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {product?.map((val) => (
              <ProductCard key={val.id} product={val} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
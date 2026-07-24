import { useState } from "react";

const categories = ["All", "Streetwear", "Tech", "Home", "Accessories", "Footwear"];
const priceRanges = ["All Prices", "Under $100", "$100 - $200", "$200+"];

function FilterSection({ title, options, active, onSelect }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-zinc-800 pb-5 mb-5">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-zinc-400 text-xs font-semibold tracking-widest uppercase mb-3"
      >
        {title}
        <span className="text-zinc-600">{open ? "\u25B2" : "\u25BC"}</span>
      </button>
      {open && (
        <div className="flex flex-col gap-1">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => onSelect(opt)}
              className={`text-left px-3 py-2 rounded-md text-sm transition-colors ${
                active === opt
                  ? "bg-orange-950/40 text-orange-500 border-l-2 border-orange-600"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-900"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FilterSidebar({ onFilterChange }) {
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState("All Prices");

  const handleCategory = (val) => {
    setCategory(val);
    onFilterChange?.({ category: val, priceRange });
  };

  const handlePrice = (val) => {
    setPriceRange(val);
    onFilterChange?.({ category, priceRange: val });
  };

  return (
    <aside className="w-64 shrink-0 bg-black-100 border-r border-zinc-800 p-6 min-h-screen">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-orange-600 text-lg">&#9881;</span>
        <h2 className="text-white font-bold tracking-wide">FILTERS</h2>
      </div>

      <FilterSection
        title="Category"
        options={categories}
        active={category}
        onSelect={handleCategory}
      />
      <FilterSection
        title="Price range"
        options={priceRanges}
        active={priceRange}
        onSelect={handlePrice}
      />
    </aside>
  );
}
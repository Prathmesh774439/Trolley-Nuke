function ProductCard({ product }) {
  const { image, category, title, rating, price } = product;

  return (
    <div className="bg-black border border-neutral-800 rounded-xl overflow-hidden hover:border-lime-500/50 transition-colors">
      <div className="relative">
        <span className="absolute top-3 left-3 bg-neutral-800/90 text-white text-xs px-2.5 py-1 rounded-full">
          {category}
        </span>
        <img src={image} alt={title} className="w-full h-56 object-contain" />
      </div>

      <div className="p-4">
        <p className="text-neutral-500 text-xs mb-1">{category}</p>
        <h3 className="text-white font-medium text-base mb-2 line-clamp-2">
          {title}
        </h3>

        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={i < Math.round(rating.rate) ? "text-[#FE4603" : "text-neutral-700"}
            >
              ★
            </span>
          ))}
          <span className="text-neutral-500 text-xs ml-1">({rating.count})</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-lime-400 font-semibold text-lg">${price}</span>
          <button className="flex items-center gap-1.5 bg-[#FE4603] hover:bg-lime-300 text-black text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            <i className="ti ti-shopping-cart text-base"></i>
            Add
          </button>
        </div>
      </div> 
    </div>
  );
}

export default ProductCard;
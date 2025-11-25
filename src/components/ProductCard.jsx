import React from "react";
import { Link } from "react-router-dom";

const StarIcon = ({ filled = false }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`h-4 w-4 ${filled ? 'text-yellow-400' : 'text-slate-600'}`}
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.071 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.031a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.03a1 1 0 00-1.175 0l-2.8 2.03c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.09 8.72c-.783-.57-.381-1.81.588-1.81h3.461a1 1 0 00.95-.69l1.07-3.292z" />
  </svg>
);

const ProductCard = ({ product, onAddToCart }) => {
  const rating = product.rating || 4.5;
  const numStars = Math.round(rating);

  const renderStars = () => {
    return Array(5).fill(0).map((_, i) => (
      <StarIcon key={i} filled={i < numStars} />
    ));
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl transform transition duration-300 ease-in-out 
    hover:scale-[1.02] hover:shadow-2xl hover:border-green-500/70 group">
      
      <Link to={`/product/${product._id}`} className="block relative aspect-[4/3] overflow-hidden bg-slate-800">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-2 left-2 flex items-center bg-slate-950/70 backdrop-blur-sm px-2 py-1 rounded-full text-white text-xs font-bold">
            <StarIcon filled={true} />
            <span className="ml-1">{rating.toFixed(1)}</span>
        </div>
      </Link>
      
      <div className="p-4 flex-1 flex flex-col gap-3">
        
        <div className="flex flex-col gap-1">
          <Link to={`/product/${product._id}`} className="focus:outline-none focus:ring-2 focus:ring-green-500 rounded">
            <h3 className="text-base font-semibold text-slate-100 line-clamp-2 hover:text-green-500 transition duration-200">
              {product.name}
            </h3>
          </Link>
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span className="capitalize">{product.category?.name || "General"}</span>
            <span className="font-medium text-slate-500">
              {product.brand || "Raynott"}
            </span>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between pt-2 border-t border-slate-800">
          
          <span className="font-extrabold text-xl text-green-500">
            ₹{product.price}
          </span>
          
          <div className="flex gap-2">
            
            <button
              onClick={() => onAddToCart && onAddToCart(product)}
              className="text-sm bg-green-600 text-white px-3 py-1.5 rounded-lg font-semibold shadow-md
                hover:bg-green-700 transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-500"
              aria-label={`Add ${product.name} to cart`}
            >
              Add to Cart
            </button>
            
            <Link
              to={`/product/${product._id}`}
              className="hidden sm:block text-sm border border-slate-700 text-slate-300 px-3 py-1.5 rounded-lg
                hover:border-green-500 hover:text-green-500 transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-500"
              aria-label={`View details for ${product.name}`}
            >
              View
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
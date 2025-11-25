import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api.js";

const ProductDetails = ({ onAddToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/products?search=${id}`).then((res) => {
      const found = res.data.find((p) => p._id === id);
      setProduct(found || null);
    });
  }, [id]);

  if (!product) return <div className="p-4">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 flex flex-col md:flex-row gap-6">
      <div className="flex-1 bg-slate-900 rounded-2xl border border-slate-800">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover rounded-2xl"
        />
      </div>
      <div className="flex-1 space-y-3">
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <div className="text-sm text-slate-400">
          {product.brand} • {product.category?.name}
        </div>
        <p className="text-sm text-slate-300">{product.description}</p>
        <div className="text-2xl font-bold text-accent">₹{product.price}</div>
        <button
          onClick={() => onAddToCart && onAddToCart(product)}
          className="mt-2 bg-accent text-slate-900 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-orange-500"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;

import React, { useEffect, useState } from "react";
import { getProductsApi } from "../services/productApi.js";
import ProductCard from "../components/ProductCard.jsx";

const Home = ({ onAddToCart }) => {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    getProductsApi().then((data) => setFeatured(data.slice(0, 4)));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-8">
      <section className="mt-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 shadow-xl shadow-slate-900/40">
        <div className="flex-1 space-y-4">
          <div className="inline-flex text-[11px] px-2 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
            ✨ Welcome to Raynott Decmart
          </div>
          <h1 className="text-3xl md:text-4xl font-bold leading-tight">
            Shop smarter with{" "}
            <span className="text-accent">Raynott Decmart</span>.
          </h1>
          <p className="text-slate-300 text-sm md:text-base">
            Curated electronics, fashion, and home products. Smooth checkout,
            clean dashboards, and a premium shopping experience.
          </p>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="relative w-64 h-40 rounded-3xl bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-200 text-[11px]">
            <div className="absolute -top-3 -left-3 bg-accent text-slate-900 px-3 py-1 rounded-full">
              New Season Drops
            </div>
            <div className="absolute -bottom-3 -right-3 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
              2–4 day delivery
            </div>
            <span>Raynott Decmart · Live Preview Card</span>
          </div>
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Featured Picks</h2>
          <span className="text-xs text-slate-400">
            Handpicked products just for you
          </span>
        </div>
        {featured.length === 0 ? (
          <div className="text-sm text-slate-400">
            No products yet. Login as admin and add some from the admin panel.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {featured.map((p) => (
              <ProductCard
                key={p._id}
                product={p}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;

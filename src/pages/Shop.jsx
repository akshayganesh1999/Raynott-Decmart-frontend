import React, { useEffect, useState } from "react";
import {
  getProductsApi,
  getCategoriesApi
} from "../services/productApi.js";
import ProductCard from "../components/ProductCard.jsx";
import CategorySidebar from "../components/CategorySidebar.jsx";
import SidebarFilters from "../components/SidebarFilters.jsx";

const Shop = ({ onAddToCart }) => {
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({});
  const [selectedCategory, setSelectedCategory] = useState("");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getCategoriesApi().then(setCategories);
  }, []);

  useEffect(() => {
    const combinedFilters = {
      ...filters,
      category: selectedCategory
    };
    getProductsApi(combinedFilters).then(setProducts);
  }, [filters, selectedCategory]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-xl font-semibold mb-4">Shop all products</h1>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex flex-col md:w-64 gap-4">
          <CategorySidebar
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
          <SidebarFilters filters={filters} setFilters={setFilters} />
        </div>

        <div className="flex-1">
          {products.length === 0 ? (
            <div className="text-sm text-slate-400">
              No products found for the selected filters.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {products.map((p) => (
                <ProductCard
                  key={p._id}
                  product={p}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;

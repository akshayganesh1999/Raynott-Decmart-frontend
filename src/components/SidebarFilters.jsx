import React, { useState } from "react";

const FilterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 12.414V16h3a1 1 0 010 2H5a1 1 0 010-2h3v-3.586l-4.707-4.707A1 1 0 013 6V3z" clipRule="evenodd" /></svg>;
const ChevronDown = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>;
const ChevronUp = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>;

const SidebarFilters = ({ filters, setFilters }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const inputClass =
    "w-full bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-500 transition duration-200 " +
    "focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500";

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <aside className="w-full md:w-56 h-fit">
      
      <div className="md:hidden mb-4">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className={`block w-full text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 rounded-lg py-2 px-3 border border-slate-700 font-semibold flex justify-between items-center text-sm ${
            isMobileOpen ? "bg-slate-800 text-slate-100" : "bg-slate-900 text-slate-300 hover:bg-slate-800"
          }`}
          aria-expanded={isMobileOpen}
          aria-controls="filter-panel"
        >
          <div className="flex items-center gap-2">
            <FilterIcon />
            Filter Products
          </div>
          {isMobileOpen ? <ChevronUp /> : <ChevronDown />}
        </button>
      </div>

      <div
        id="filter-panel"
        className={`bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl transition-all duration-300 ease-in-out 
          ${isMobileOpen ? "block" : "hidden md:block"}`}
      >
        <h2 className="text-lg font-bold text-slate-100 mb-4 border-b border-slate-700/50 pb-2 flex items-center gap-2">
            <FilterIcon />
            Advanced Filters
        </h2>

        <div className="space-y-4">
            
            <div className="text-sm">
                <label className="block mb-1 text-slate-300 font-medium">Search Keyword</label>
                <input
                    type="text"
                    value={filters.search || ""}
                    onChange={(e) => handleFilterChange("search", e.target.value)}
                    placeholder="e.g., Laptop, Wireless"
                    className={inputClass}
                />
            </div>

            <div className="text-sm">
                <label className="block mb-1 text-slate-300 font-medium">Max Price (₹)</label>
                <input
                    type="number"
                    value={filters.maxPrice || ""}
                    onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
                    placeholder="5000"
                    className={inputClass}
                />
                <p className="text-xs text-slate-500 mt-1">
                    Current Max: ₹{filters.maxPrice || 'Unlimited'}
                </p>
            </div>

            <div className="text-sm">
                <label className="block mb-1 text-slate-300 font-medium">Min Rating</label>
                <select
                    value={filters.minRating || 0}
                    onChange={(e) => handleFilterChange("minRating", e.target.value)}
                    className={inputClass + " appearance-none cursor-pointer"}
                >
                    <option value={0}>All Ratings</option>
                    <option value={4}>4 Stars & Up</option>
                    <option value={3}>3 Stars & Up</option>
                    <option value={2}>2 Stars & Up</option>
                </select>
            </div>

            <div className="text-sm">
                <label className="block mb-1 text-slate-300 font-medium">Brand Name</label>
                <input
                    type="text"
                    value={filters.brand || ""}
                    onChange={(e) => handleFilterChange("brand", e.target.value)}
                    placeholder="e.g., Apple, Samsung"
                    className={inputClass}
                />
            </div>

            <button
                onClick={() => setFilters({})}
                className="mt-4 w-full text-sm font-semibold bg-green-600 hover:bg-green-700 text-white rounded-lg py-2 transition duration-200
                focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
                Clear Filters
            </button>
        </div>
      </div>
    </aside>
  );
};

export default SidebarFilters;
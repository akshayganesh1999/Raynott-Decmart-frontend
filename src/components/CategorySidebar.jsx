import React, { useState } from "react";

const CategorySidebar = ({ categories, selected, onSelect }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const ListIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>;
  const ChevronDown = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>;
  const ChevronUp = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>;

  const baseButtonClass =
    "block w-full text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg py-2 px-3";

  const getListItemClass = (id) =>
    `${baseButtonClass} text-sm font-medium ${
      selected === id
        ? "bg-green-500 text-slate-900 shadow-md focus:ring-green-500 focus:ring-offset-slate-900"
        : "text-slate-300 hover:bg-slate-800 focus:ring-slate-400 focus:ring-offset-slate-900"
    }`;

  const getMobileHeaderClass = () =>
    `${baseButtonClass} border border-slate-700 font-semibold flex justify-between items-center ${
      isMobileOpen ? "bg-slate-800 text-slate-100" : "bg-slate-900 text-slate-300 hover:bg-slate-800"
    }`;

  const selectedCategoryName =
    categories.find((cat) => cat._id === selected)?.name || "All";
    
  const handleSelect = (id) => {
    onSelect(id);
    setIsMobileOpen(false);
  };

  return (
    <aside className="w-full md:w-56 h-fit">
      <div className="md:hidden mb-4">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className={getMobileHeaderClass()}
          aria-expanded={isMobileOpen}
          aria-controls="category-list"
        >
          <div className="flex items-center gap-2">
            <ListIcon />
            {selected ? selectedCategoryName : 'Select Category'}
          </div>
          {isMobileOpen ? <ChevronUp /> : <ChevronDown />}
        </button>
      </div>

      <div
        id="category-list"
        className={`bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl transition-all duration-300 ease-in-out 
          ${isMobileOpen ? "block" : "hidden md:block"}`}
      >
        <h2 className="text-lg font-bold text-slate-100 mb-4 border-b border-slate-700/50 pb-2 flex items-center gap-2">
          <ListIcon />
          Shop Categories
        </h2>
        
        <div className="space-y-1 max-h-[70vh] md:max-h-[800px] overflow-y-auto custom-scrollbar pr-1">
          <button
            onClick={() => handleSelect("")}
            className={getListItemClass("")}
          >
            All Products
          </button>
          
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => handleSelect(cat._id)}
              className={getListItemClass(cat._id)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default CategorySidebar;
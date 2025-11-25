import React, { useEffect, useState } from "react";
import {
  getProductsApi,
  getCategoriesApi,
  createProductApi,
  uploadImageApi,
  deleteProductApi, 
} from "../services/productApi.js";

const ProductIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const PriceIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 8h6m-5 0h-2m2 0C7 8 7 8 7 8a2 2 0 00-2 2v4a2 2 0 002 2h6a2 2 0 002-2v-4a2 2 0 00-2-2h-2zm-3 8v3M15 16v3" /></svg>;
const StockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>;
const SpinnerIcon = () => (
    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    brand: "",
    stock: "",
    category: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const fetchData = () => {
    getProductsApi().then(setProducts).catch(console.error);
    getCategoriesApi().then(setCategories).catch(console.error);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
  };
  
  const validateForm = () => {
    const { name, price, stock, category } = form;
    if (!name || !price || !stock || !category) {
      setError("Please fill in all required fields (Name, Price, Stock, Category).");
      return false;
    }
    if (isNaN(Number(price)) || Number(price) <= 0) {
      setError("Price must be a positive number.");
      return false;
    }
    if (isNaN(Number(stock)) || Number(stock) < 0) {
      setError("Stock must be a non-negative number.");
      return false;
    }
    setError(null);
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(null);
    setError(null);
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      let imageUrl = "https://placehold.co/400x300?text=Raynott+Decmart";

      if (imageFile) {
        const uploadRes = await uploadImageApi(imageFile);
        imageUrl = uploadRes.imageUrl;
      }

      const newProduct = await createProductApi({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        image: imageUrl,
      });

      setForm({ name: "", description: "", price: "", brand: "", stock: "", category: "" });
      setImageFile(null);
      setSuccess(`Product "${newProduct.name}" created successfully!`);
      fetchData();
      
    } catch (err) {
      console.error(err);
      const serverMsg = err.response?.data?.message || "Check server logs for specific database/validation error.";
      setError(`Failed to create product: ${serverMsg}`);
    } finally {
      setLoading(false);
    }
  };
  
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete product: ${name}?`)) return;
    
    try {
        await deleteProductApi(id);
        setSuccess(`Product "${name}" deleted successfully.`);
        fetchData();
    } catch (err) {
        console.error(err);
        setError(`Failed to delete product: ${name}`);
    }
  };

  const inputClass = 
    "w-full bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-500 transition duration-200 " +
    "focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500";

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid lg:grid-cols-3 gap-8">
      
      <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl h-fit">
        <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
          <ProductIcon />
          New Product Entry
        </h3>
        
        {error && (
            <div className="text-xs text-red-300 bg-red-900/60 border border-red-700/50 px-3 py-2 rounded-lg">
                <span className="font-semibold block mb-1">Error:</span>
                {error}
            </div>
        )}
        
        {success && (
            <div className="text-xs text-green-300 bg-green-900/60 border border-green-700/50 px-3 py-2 rounded-lg">
                <span className="font-semibold block mb-1">Success!</span>
                {success}
            </div>
        )}

        <form className="space-y-3" onSubmit={handleSubmit}>
          
          <input
            name="name"
            placeholder="Product Name *"
            value={form.name}
            onChange={handleChange}
            className={inputClass}
            required
          />
          
          <input
            name="brand"
            placeholder="Brand / Manufacturer"
            value={form.brand}
            onChange={handleChange}
            className={inputClass}
          />
          
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className={inputClass + " appearance-none cursor-pointer"}
            required
          >
            <option value="" disabled>Select Category *</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
          
          <textarea
            name="description"
            placeholder="Full Product Description"
            value={form.description}
            onChange={handleChange}
            rows="3"
            className={inputClass}
          />
          
          <div className="flex gap-3">
            <div className="relative w-1/2">
                <input
                    type="number"
                    name="price"
                    placeholder="Price (₹)*"
                    value={form.price}
                    onChange={handleChange}
                    className={inputClass + " pl-7"}
                    required
                    min="0.01"
                />
                <PriceIcon className="absolute top-1/2 left-2 transform -translate-y-1/2 text-slate-500" />
            </div>
            <div className="relative w-1/2">
                <input
                    type="number"
                    name="stock"
                    placeholder="Stock Qty *"
                    value={form.stock}
                    onChange={handleChange}
                    className={inputClass + " pl-7"}
                    required
                    min="0"
                />
                <StockIcon className="absolute top-1/2 left-2 transform -translate-y-1/2 text-slate-500" />
            </div>
          </div>
          
          <div className="space-y-1 pt-2">
            <label className="block text-xs text-slate-400 font-medium ml-1">
                Product Image (Optional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full text-xs file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-500/10 file:text-green-400 hover:file:bg-green-500/20 transition duration-200"
            />
            {imageFile && (
                <p className="text-[10px] text-green-400 ml-1 mt-1">
                    Selected: {imageFile.name}
                </p>
            )}
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2.5 rounded-lg text-sm font-bold mt-4 shadow-md transition duration-200 flex items-center justify-center gap-2
              ${loading 
                ? "bg-green-700 cursor-not-allowed opacity-75 text-white" 
                : "bg-green-500 text-slate-900 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-900"
              }`}
          >
            {loading ? <><SpinnerIcon /> Saving Product...</> : "Save New Product"}
          </button>
        </form>
      </div>

      <div className="lg:col-span-2">
        <h3 className="text-xl font-bold mb-4 border-b border-slate-800 pb-2">
            Product Catalog ({products.length})
        </h3>
        <div className="space-y-3">
          {products.map((p) => (
            <div
              key={p._id}
              className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 shadow-md hover:border-green-500/50 transition duration-200"
            >
              <div className="flex items-center gap-4">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-12 h-12 rounded-lg object-cover border border-slate-700"
                />
                <div className="text-sm">
                  <div className="font-bold text-slate-100 line-clamp-1">{p.name}</div>
                  <div className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                    <span className="font-semibold text-green-400">₹{p.price.toLocaleString()}</span>
                    <span>|</span>
                    <span className="text-slate-500">{p.brand || 'No Brand'}</span>
                    <span>|</span>
                    <span className="text-slate-500">{p.category?.name || 'Uncategorized'}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-xs">
                <div className={`px-2 py-1 rounded-full font-medium ${p.stock > 10 ? 'bg-green-900/30 text-green-400' : p.stock > 0 ? 'bg-yellow-900/30 text-yellow-400' : 'bg-red-900/30 text-red-400'}`}>
                    Stock: {p.stock}
                </div>
                
                <button
                    className="text-red-500 hover:text-red-400 transition"
                    onClick={() => handleDelete(p._id, p.name)}
                    aria-label={`Delete ${p.name}`}
                >
                    <TrashIcon />
                </button>
              </div>
            </div>
          ))}
          
          {products.length === 0 && (
            <div className="text-sm text-slate-500 bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
              No products found. Start by adding one in the form.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
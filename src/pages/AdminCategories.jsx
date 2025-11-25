import React, { useEffect, useState } from "react";
import api from "../services/api";
import { Trash2, Plus, Loader2 } from 'lucide-react';

const AdminCategories = () => {
    const [categories, setCategories] = useState([]);
    const [newCategoryName, setNewCategoryName] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState(null);

    const fetchCategories = async () => {
        setLoading(true);
        setError(null);
        try {
            const { data } = await api.get("/categories");
            setCategories(data);
        } catch (err) {
            console.error("Failed to fetch categories:", err);
            setError("Failed to load categories. Check server connection.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleAddCategory = async (e) => {
        e.preventDefault();
        if (!newCategoryName.trim()) return;

        setLoading(true);
        setError(null);
        setMessage(null);

        try {
            const { data } = await api.post("/categories", { name: newCategoryName.trim() });

            setCategories([...categories, data.category]);
            setNewCategoryName("");
            setMessage(`Category '${data.category.name}' added successfully!`);

        } catch (err) {
            console.error("Failed to add category:", err);
            const msg = err.response?.data?.message || "Failed to add category.";
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteCategory = async (categoryId, categoryName) => {
        if (!window.confirm(`Are you sure you want to delete the category: ${categoryName}?`)) {
            return;
        }

        setLoading(true);
        setError(null);
        setMessage(null);

        try {
            await api.delete(`/categories/${categoryId}`);

            setCategories(categories.filter(c => c._id !== categoryId));
            setMessage(`Category '${categoryName}' deleted successfully.`);

        } catch (err) {
            console.error("Failed to delete category:", err);
            const msg = err.response?.data?.message || "Failed to delete category.";
            setError(msg);
        } finally {
            setLoading(false);
        }
    };


    if (loading && categories.length === 0) {
        return (
            <div className="text-center py-10 text-slate-400">
                <Loader2 className="animate-spin w-6 h-6 mx-auto mb-2 text-indigo-400" />
                Loading categories...
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-5 text-white">
            <h1 className="text-2xl font-semibold mb-6">📦 Manage Categories</h1>

            {error && (
                <div className="bg-red-900/50 border border-red-700 text-red-300 p-3 rounded-xl text-sm mb-4">
                    Error: {error}
                </div>
            )}
            {message && (
                <div className="bg-green-900/50 border border-green-700 text-green-300 p-3 rounded-xl text-sm mb-4">
                    Success: {message}
                </div>
            )}

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8">
                <h2 className="text-lg font-medium mb-4">Add New Category</h2>
                <form onSubmit={handleAddCategory} className="flex space-x-3">
                    <input
                        type="text"
                        placeholder="e.g., Electronics, Home Decor"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        className="flex-grow px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg"
                        disabled={loading}
                        required
                    />
                    <button
                        type="submit"
                        className="flex items-center px-4 py-2 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition disabled:bg-indigo-800 disabled:opacity-50"
                        disabled={loading}
                    >
                        {loading ? <Loader2 className="animate-spin w-4 h-4 mr-2" /> : <Plus className="w-4 h-4 mr-1" />}
                        Add
                    </button>
                </form>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <h2 className="text-lg font-medium mb-4">{`Existing Categories (${categories.length})`}</h2>
                {categories.length === 0 && !loading && (
                    <p className="text-slate-500">No categories found. Use the form above to add one.</p>
                )}
                <ul className="space-y-3">
                    {categories.map((category) => (
                        <li
                            key={category._id}
                            className="flex justify-between items-center p-3 bg-slate-800 rounded-lg border border-slate-700"
                        >
                            <span className="text-sm">{category.name}</span>
                            <button
                                onClick={() => handleDeleteCategory(category._id, category.name)}
                                className="text-red-400 hover:text-red-500 transition disabled:opacity-50"
                                title="Delete Category"
                                disabled={loading}
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default AdminCategories;
import React, { useState } from "react";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";
import { Link, useNavigate } from "react-router-dom";

const SpinnerIcon = () => (
  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

const Register = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const { data } = await api.post("/auth/register", form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass =
    "w-full bg-slate-800/50 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-slate-200 placeholder-slate-500 transition duration-200 " +
    "focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500";

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6 shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-center text-slate-100">
          Create Your Account 🛍️
        </h2>
        {error && (
          <div className="text-sm text-red-300 bg-red-900/60 border border-red-700/50 px-4 py-3 rounded-xl transition duration-300 animate-pulse">
            <span className="font-semibold block mb-1">Registration Error:</span>
            {error}
          </div>
        )}
        <div className="space-y-1.5 text-sm">
          <label htmlFor="name-input" className="text-slate-300 font-medium">Full Name</label>
          <input
            id="name-input"
            name="name"
            required
            onChange={handleChange}
            placeholder="John Doe"
            className={inputClass}
          />
        </div>
        <div className="space-y-1.5 text-sm">
          <label htmlFor="email-input" className="text-slate-300 font-medium">Email Address</label>
          <input
            id="email-input"
            type="email"
            name="email"
            required
            onChange={handleChange}
            placeholder="your@email.com"
            className={inputClass}
          />
        </div>
        <div className="space-y-1.5 text-sm">
          <label htmlFor="password-input" className="text-slate-300 font-medium">Password</label>
          <input
            id="password-input"
            type="password"
            name="password"
            required
            onChange={handleChange}
            placeholder="Must be at least 8 characters"
            className={inputClass}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-2.5 rounded-lg text-sm font-bold shadow-lg transition duration-200 flex items-center justify-center gap-2
            ${isLoading
              ? "bg-green-700 cursor-not-allowed opacity-75 text-white"
              : "bg-green-500 text-slate-900 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-900"
            }`}
        >
          {isLoading ? (
            <>
              <SpinnerIcon />
              Creating Account...
            </>
          ) : (
            "Register Account"
          )}
        </button>
        <div className="text-sm text-slate-400 text-center pt-2">
          Already have an account?{" "}
          <Link to="/login" className="text-green-500 hover:text-green-400 font-semibold transition duration-200">
            Login
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
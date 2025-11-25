import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = ({ cartCount }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-2 py-2 px-3 lg:py-0 lg:px-0 text-base lg:text-sm font-medium transition duration-200 ease-in-out 
     hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-slate-950/95
     ${isActive ? "text-accent bg-slate-800 lg:bg-transparent rounded-lg" : "text-slate-200"}`;

  const handleLinkClick = () => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };

  const MenuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>;
  const CloseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;
  const ShopIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.354 12 5 12h14a1 1 0 000-2H5.404l.29-1.164A9.914 9.914 0 004 8V5a1 1 0 00-1-1H2a1 1 0 000 2h1z" /></svg>;
  const AdminIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 110-6 3 3 0 010 6z" /></svg>;
  const DashboardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.98 5.98 0 0010 16a5.978 5.978 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" /></svg>;
  const CartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.354 12 5 12h14a1 1 0 000-2H5.404l.29-1.164A9.914 9.914 0 004 8V5a1 1 0 00-1-1H2a1 1 0 000 2h1z" /></svg>;

  return (
    <nav className="bg-slate-950/95 border-b border-slate-800 sticky top-0 z-50 backdrop-blur-md shadow-lg transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group focus:outline-none focus:ring-2 focus:ring-accent rounded transition-all" onClick={handleLinkClick}>
          <span className="bg-green-300 px-3 py-1 rounded-xl text-slate-900 font-black text-xl lg:text-lg transition-colors group-hover:bg-green-500">
            R
          </span>
          <div>
            <div className="font-extrabold text-xl lg:text-lg tracking-tight text-white transition-colors group-hover:text-accent">
              Raynott Decmart
            </div>
            <div className="text-[11px] text-slate-400 -mt-0.5 hidden sm:block">
              Your daily smart shopping hub
            </div>
          </div>
        </Link>
        <div className="hidden lg:flex items-center gap-8">
          <NavLink to="/shop" className={linkClass} onClick={handleLinkClick}>
            Shop
          </NavLink>

          {user && user.role === "admin" && (
            <NavLink to="/admin" className={linkClass} onClick={handleLinkClick}>
              Admin
            </NavLink>
          )}

          {user && (
            <NavLink to="/dashboard" className={linkClass} onClick={handleLinkClick}>
              My Account
            </NavLink>
          )}

          <NavLink to="/cart" className={linkClass} onClick={handleLinkClick}> {/* Changed to /cart for better UX */}
            Cart
            {cartCount > 0 && (
              <span className="ml-1 text-[11px] font-bold bg-accent text-slate-900 px-1.5 py-0.5 rounded-full min-w-[22px] text-center">
                {cartCount}
              </span>
            )}
          </NavLink>

          {user ? (
            <button
              onClick={handleLogout}
              className="text-sm bg-slate-800 text-white font-semibold hover:bg-slate-700 px-4 py-2 rounded-xl transition duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-slate-950/95"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="text-sm bg-green-500 text-slate-900 px-4 py-2 rounded-xl font-bold hover:bg-green-600 transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-950/95"
              onClick={handleLinkClick}
            >
              Login
            </Link>
          )}
        </div>
        <div className="lg:hidden flex items-center gap-4">
          <NavLink to="/cart" className="relative text-white hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent rounded p-2" onClick={handleLinkClick}>
            <CartIcon />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 transform translate-x-1 -translate-y-1 text-[10px] font-bold bg-accent text-slate-900 px-1.5 py-0.5 rounded-full min-w-[20px] text-center leading-none">
                {cartCount}
              </span>
            )}
          </NavLink>

          <button
            onClick={toggleMobileMenu}
            className="text-slate-200 hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent rounded p-2 transition duration-200"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation"
          >
            {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? "max-h-screen opacity-100 py-2" : "max-h-0 opacity-0 overflow-hidden"
          } bg-slate-950/95 shadow-xl`}
      >
        <div className="px-4 pb-3 space-y-2 sm:px-6">
          <NavLink to="/" className={linkClass} onClick={handleLinkClick}>
            <ShopIcon /> Home
          </NavLink>

          <NavLink to="/shop" className={linkClass} onClick={handleLinkClick}>
            <ShopIcon /> Shop
          </NavLink>

          {user && user.role === "admin" && (
            <NavLink to="/admin" className={linkClass} onClick={handleLinkClick}>
              <AdminIcon /> Admin
            </NavLink>
          )}

          {user && (
            <NavLink to="/dashboard" className={linkClass} onClick={handleLinkClick}>
              <DashboardIcon /> My Account
            </NavLink>
          )}
          <div className="pt-2">
            {user ? (
              <button
                onClick={handleLogout}
                className="w-full text-base bg-slate-800 text-white font-semibold hover:bg-slate-700 px-4 py-2 rounded-xl transition duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-slate-950/95"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="text-sm bg-green-500 text-slate-900 px-4 py-2 rounded-xl font-bold hover:bg-green-600 transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-950/95"
                onClick={handleLinkClick}
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
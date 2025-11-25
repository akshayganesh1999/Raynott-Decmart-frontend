import React from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { Link } from "react-router-dom";

const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const OrdersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M15 12a1 1 0 11-2 0 1 1 0 012 0z" /></svg>;
const HeartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>;
const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;


const UserDashboard = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center text-slate-400">
        <p>Loading user data or please <Link to="/login" className="text-green-500 font-semibold">log in</Link> to view your dashboard.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-100 mb-1">
          Hello, {user.name.split(" ")[0]}! 👋
        </h1>
        <p className="text-base text-slate-400">
          Welcome to your personalized Raynott Decmart account dashboard.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg space-y-4">
          <div className="flex items-center gap-3">
            <UserIcon />
            <h3 className="text-lg font-bold text-slate-200">Account Details</h3>
          </div>
          <div className="text-sm space-y-2 text-slate-300">
            <p className="flex justify-between border-b border-slate-800 pb-1">
              <span className="font-medium text-slate-400">Full Name:</span>
              <span className="font-semibold">{user.name}</span>
            </p>
            <p className="flex justify-between border-b border-slate-800 pb-1">
              <span className="font-medium text-slate-400">Email:</span>
              <span className="font-semibold">{user.email}</span>
            </p>
            <p className="flex justify-between border-b border-slate-800 pb-1">
              <span className="font-medium text-slate-400">Role:</span>
              <span className={`font-semibold capitalize ${user.role === 'admin' ? 'text-red-400' : 'text-green-500'}`}>{user.role}</span>
            </p>
          </div>
          <Link
            to="/account/settings"
            className="mt-4 block w-full text-center py-2 bg-green-500/10 text-green-400 rounded-lg text-xs font-semibold hover:bg-green-500/20 transition flex items-center justify-center"
          >
            <SettingsIcon />
            Manage Account Settings
          </Link>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg space-y-4">
          <div className="flex items-center gap-3">
            <OrdersIcon />
            <h3 className="text-lg font-bold text-slate-200">My Orders</h3>
          </div>
          <p className="text-sm text-slate-400 h-16 flex items-center">
            View the status of your recent purchases and check your full order history.
          </p>
          <Link
            to="/orders"
            className="mt-4 block w-full text-center py-2 bg-yellow-500/10 text-yellow-400 rounded-lg text-xs font-semibold hover:bg-yellow-500/20 transition"
          >
            View Order History
          </Link>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg space-y-4">
          <div className="flex items-center gap-3">
            <HeartIcon />
            <h3 className="text-lg font-bold text-slate-200">Wishlist</h3>
          </div>
          <p className="text-sm text-slate-400 h-16 flex items-center">
            Save items you love and want to buy later.
          </p>
          <Link
            to="/wishlist"
            className="mt-4 block w-full text-center py-2 bg-red-500/10 text-red-400 rounded-lg text-xs font-semibold hover:bg-red-500/20 transition"
          >
            Go to Wishlist
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
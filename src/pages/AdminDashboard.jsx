import React, { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a5.5 5.5 0 110 9.292 5.5 5.5 0 010-9.292zM12 20.25v-1.75c-3.5 0-6.5 1.75-6.5 3.5h13c0-1.75-3-3.5-6.5-3.5z" /></svg>;
const ProductIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>;
const OrderIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>;
const RevenueIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m4 4h7a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zM9 9h6m-6 3h6m-6 3h6" /></svg>;
const CategoryIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>;

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        usersCount: 0,
        productsCount: 0,
        ordersCount: 0,
        totalRevenue: 0
    });

    useEffect(() => {
        api.get("/admin/stats").then((res) => setStats(res.data));
    }, []);

    const cards = [
        {
            label: "Total Users",
            value: stats.usersCount,
            link: "/admin/users",
            hint: "Registered customers",
            icon: <UserIcon />,
            colorClass: "border-green-500/50"
        },
        {
            label: "Total Products",
            value: stats.productsCount,
            link: "/admin/products",
            hint: "Current product catalog",
            icon: <ProductIcon />,
            colorClass: "border-blue-500/50"
        },
        {
            label: "Total Orders",
            value: stats.ordersCount,
            link: "/admin/orders",
            hint: "Orders placed (lifetime)",
            icon: <OrderIcon />,
            colorClass: "border-yellow-500/50"
        },
        {
            label: "Total Revenue",
            value: `₹${stats.totalRevenue.toLocaleString()}`,
            link: "/admin/orders",
            hint: "Lifetime gross sales",
            icon: <RevenueIcon />,
            colorClass: "border-indigo-500/50"
        },
        {
            label: "Product Categories",
            value: "Manage",
            link: "/admin/categories",
            hint: "Create & edit types",
            icon: <CategoryIcon />,
            colorClass: "border-purple-500/50"
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
                        <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-100 mb-1">
                    📊 Admin Control Panel
                </h1>
                <p className="text-sm text-slate-400">
                    Quick overview of Raynott Decmart e-commerce performance and management shortcuts.
                </p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
                {cards.map((card) => (
                    <Link
                        key={card.label}
                        to={card.link}
                        className={`bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg transform transition duration-300 ease-in-out 
                                    hover:shadow-xl hover:bg-slate-800/50 hover:border-green-500/70 group ${card.colorClass}`}
                    >
                        <div className="flex items-start justify-between">
                            <div className="text-3xl font-extrabold text-white group-hover:text-green-500 transition duration-200">
                                {card.value}
                            </div>
                            {card.icon}
                        </div>
                        
                        <div className="text-xs text-slate-400 font-medium mt-3 uppercase tracking-wider">
                            {card.label}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-1">
                            {card.hint}
                        </div>
                    </Link>
                ))}
            </div>

            <div className="mt-12">
                <h2 className="text-xl font-semibold mb-4 border-b border-slate-800 pb-2">
                    Management Shortcuts
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Link 
                        to="/admin/reports" 
                        className="bg-slate-900/50 border border-slate-700/50 text-center py-4 rounded-lg hover:border-green-500 transition text-sm font-medium"
                    >
                        View Analytics Reports
                    </Link>
                    <Link 
                        to="/admin/settings" 
                        className="bg-slate-900/50 border border-slate-700/50 text-center py-4 rounded-lg hover:border-green-500 transition text-sm font-medium"
                    >
                        App Settings
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
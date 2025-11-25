import React, { useEffect, useState } from "react";
import api from "../services/api";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  const loadOrders = async () => {
    const { data } = await api.get("/orders");
    setOrders(data);
  };

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}`, { status });
    loadOrders();
  };

  const deleteOrder = async (id) => {
    if (!confirm("Delete this order?")) return;
    await api.delete(`/orders/${id}`);
    loadOrders();
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const nextStatus = {
    pending: "processing",
    processing: "shipped",
    shipped: "completed",
  };

  return (
    <div className="max-w-5xl mx-auto p-5">
      <h1 className="text-xl font-semibold mb-6">Orders Management</h1>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-slate-400 border-b border-slate-800">
            <tr>
              <th className="p-3">Order ID</th>
              <th className="p-3">User</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Status</th>
              <th className="p-3">Items</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((o) => (
              <tr
                key={o._id}
                className="border-b border-slate-800 hover:bg-slate-800/30"
              >
                <td className="p-3 text-xs">{o._id}</td>

                <td className="p-3">
                  {o.user?.name} <br />
                  <span className="text-[11px] text-slate-400">
                    {o.user?.email}
                  </span>
                </td>

                <td className="p-3 font-bold text-accent">₹{o.totalAmount}</td>

                <td className="p-3 capitalize">{o.status}</td>

                <td className="p-3">
                  {o.items.map((item) => (
                    <div key={item.product?._id} className="text-xs">
                      {item.product?.name} × {item.qty}
                    </div>
                  ))}
                </td>

                <td className="p-3 text-right space-x-2">
                  {nextStatus[o.status] && (
                    <button
                      onClick={() => updateStatus(o._id, nextStatus[o.status])}
                      className="px-2 py-1 text-xs bg-slate-800 rounded-lg hover:bg-slate-700"
                    >
                      Mark {nextStatus[o.status]}
                    </button>
                  )}

                  <button
                    onClick={() => deleteOrder(o._id)}
                    className="px-2 py-1 text-xs bg-red-600 rounded-lg hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <p className="text-center text-slate-500 py-6">No orders found</p>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;

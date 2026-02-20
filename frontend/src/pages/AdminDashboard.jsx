import { useEffect, useState } from "react";
import API from "../api/api";

export default function AdminDashboard() {
    const [users, setUsers] = useState([]);
    const [pendingHostels, setPendingHostels] = useState([]);
    const [activeTab, setActiveTab] = useState("hostels"); // 'hostels' or 'users'

    const fetchUsers = async () => {
        try {
            const res = await API.get("/admin/users");
            setUsers(res.data);
        } catch (error) {
            console.error("Failed to fetch users");
        }
    };

    const fetchPendingHostels = async () => {
        try {
            const res = await API.get("/admin/hostels/pending");
            setPendingHostels(res.data);
        } catch (error) {
            console.error("Failed to fetch pending hostels");
        }
    };

    const deleteUser = async (id) => {
        if (!window.confirm("Are you sure you want to remove this user?")) return;
        try {
            await API.delete(`/admin/users/${id}`);
            fetchUsers();
        } catch (error) {
            alert("Failed to delete user");
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await API.put(`/admin/hostels/${id}/status`, { status });
            fetchPendingHostels();
        } catch (error) {
            alert("Failed to update status");
        }
    };

    useEffect(() => {
        fetchUsers();
        fetchPendingHostels();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Admin Dashboard</h1>
                    <p className="text-gray-500 mt-2">Oversee platform activity, manage users, and approve listings.</p>
                </div>

                {/* Tabs */}
                <div className="flex space-x-4 mb-6 border-b border-gray-200">
                    <button
                        className={`pb-3 px-1 font-medium text-sm transition-colors relative ${activeTab === 'hostels' ? 'text-rose-600' : 'text-gray-500 hover:text-gray-700'}`}
                        onClick={() => setActiveTab('hostels')}
                    >
                        Pending Approvals
                        {activeTab === 'hostels' && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-rose-600 rounded-t-full"></span>
                        )}
                        {pendingHostels.length > 0 && (
                            <span className="ml-2 bg-rose-100 text-rose-600 text-xs font-bold px-2 py-0.5 rounded-full">{pendingHostels.length}</span>
                        )}
                    </button>
                    <button
                        className={`pb-3 px-1 font-medium text-sm transition-colors relative ${activeTab === 'users' ? 'text-rose-600' : 'text-gray-500 hover:text-gray-700'}`}
                        onClick={() => setActiveTab('users')}
                    >
                        User Management
                        {activeTab === 'users' && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-rose-600 rounded-t-full"></span>
                        )}
                    </button>
                </div>

                {/* Content Area */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

                    {/* Pending Hostels Tab */}
                    {activeTab === 'hostels' && (
                        <div>
                            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                                <h2 className="text-lg font-bold text-gray-800">Pending Hostel Listings</h2>
                            </div>

                            {pendingHostels.length === 0 ? (
                                <div className="p-12 text-center text-gray-500">
                                    <div className="inline-block p-4 bg-green-50 rounded-full mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-green-500">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                        </svg>
                                    </div>
                                    <p className="text-lg font-medium text-gray-900">All caught up!</p>
                                    <p>There are no pending hostel approvals at the moment.</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-gray-50 border-b border-gray-100">
                                            <tr>
                                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Property Name</th>
                                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Owner</th>
                                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Location</th>
                                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Price</th>
                                                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {pendingHostels.map((h) => (
                                                <tr key={h._id} className="hover:bg-gray-50 transition">
                                                    <td className="px-6 py-4">
                                                        <div className="font-medium text-gray-900">{h.name}</div>
                                                        <div className="text-xs text-gray-500 mt-1 truncate max-w-xs">{h.description}</div>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-600">
                                                        {h.owner?.name || "Unknown"}
                                                        <div className="text-xs text-gray-400">{h.owner?.email}</div>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-600">{h.place}</td>
                                                    <td className="px-6 py-4 text-sm font-semibold text-rose-500">₹{h.price}</td>
                                                    <td className="px-6 py-4 text-right space-x-2">
                                                        <button
                                                            onClick={() => handleStatusUpdate(h._id, "approved")}
                                                            className="bg-green-50 text-green-600 hover:bg-green-100 hover:text-green-700 px-4 py-2 rounded-lg text-sm font-semibold transition"
                                                        >
                                                            Approve
                                                        </button>
                                                        <button
                                                            onClick={() => handleStatusUpdate(h._id, "rejected")}
                                                            className="bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 px-4 py-2 rounded-lg text-sm font-semibold transition"
                                                        >
                                                            Reject
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Users Management Tab */}
                    {activeTab === 'users' && (
                        <div>
                            <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                                <h2 className="text-lg font-bold text-gray-800">Platform Users</h2>
                                <span className="text-xs font-medium bg-gray-200 text-gray-600 px-2 py-1 rounded">Total: {users.length}</span>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-50 border-b border-gray-100">
                                        <tr>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Name</th>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Email</th>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Role</th>
                                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {users.map((u) => (
                                            <tr key={u._id} className="hover:bg-gray-50 transition">
                                                <td className="px-6 py-4 text-sm font-medium text-gray-900 flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                                                        {u.name?.charAt(0).toUpperCase()}
                                                    </div>
                                                    {u.name}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{u.email}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 text-xs font-bold rounded-full uppercase tracking-wide ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' :
                                                            u.role === 'owner' ? 'bg-blue-100 text-blue-700' :
                                                                'bg-gray-100 text-gray-700'
                                                        }`}>
                                                        {u.role}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    {u.role !== 'admin' && (
                                                        <button
                                                            onClick={() => deleteUser(u._id)}
                                                            className="text-gray-400 hover:text-red-600 transition p-2 hover:bg-red-50 rounded-full"
                                                            title="Remove User"
                                                        >
                                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                                <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                                            </svg>
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

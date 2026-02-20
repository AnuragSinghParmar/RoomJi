import { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Profile() {
    const [bookings, setBookings] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();

    const fetchBookings = async () => {
        try {
            const res = await API.get("/bookings/user");
            setBookings(res.data);
        } catch (error) {
            console.error("Error fetching bookings:", error);
        }
    };

    useEffect(() => { fetchBookings(); }, []);

    const cancel = async (id) => {
        if (!window.confirm("Are you sure you want to cancel this booking?")) return;
        try {
            await API.put(`/bookings/cancel/${id}`);
            fetchBookings();
        } catch (error) {
            alert("Error cancelling booking");
        }
    };

    const logout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        navigate("/login");
    };

    if (!user) return <div className="p-10 text-center">Please login to view profile.</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-sans">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Account</h1>
            <p className="text-gray-500 mb-8">Manage your profile and bookings</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Profile Sidebar */}
                <div className="md:col-span-1">
                    <div className="border border-gray-200 rounded-xl p-6 shadow-sm sticky top-24">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center text-3xl font-bold text-gray-500 mb-4">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                            <p className="text-gray-500 text-sm mb-4">{user.email}</p>

                            <div className="w-full border-t border-gray-200 my-4"></div>

                            <div className="w-full text-left space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-600">Role</span>
                                    <span className="font-semibold capitalize">{user.role}</span>
                                </div>
                            </div>

                            <button
                                onClick={logout}
                                className="mt-8 w-full border border-black text-black py-2 rounded-lg font-semibold hover:bg-gray-50 transition"
                            >
                                Log out
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content: Bookings */}
                <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold mb-6 text-gray-900">Your trips</h2>

                    {bookings.length === 0 ? (
                        <div className="border-t border-gray-200 py-8">
                            <h3 className="text-lg font-medium text-gray-900">No trips booked... yet!</h3>
                            <p className="text-gray-500 mt-2 mb-6">Time to dust off your bags and start planning your next adventure.</p>
                            <button
                                onClick={() => navigate('/')}
                                className="border border-black text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
                            >
                                Start searching
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {bookings.map(b => (
                                <div key={b._id} className="flex flex-col md:flex-row gap-4 border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition group bg-white">
                                    {/* Image */}
                                    <div className="w-full md:w-64 h-48 bg-gray-200 relative">
                                        <img
                                            src={b.hostel?.images && b.hostel.images[0] ? b.hostel.images[0] : "https://via.placeholder.com/300"}
                                            className="w-full h-full object-cover"
                                            alt={b.hostel?.name}
                                        />
                                        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold shadow-sm uppercase">
                                            {b.status}
                                        </div>
                                    </div>

                                    {/* Details */}
                                    <div className="p-4 flex-1 flex flex-col justify-between">
                                        <div>
                                            <div className="flex justify-between items-start">
                                                <h3 className="text-xl font-bold text-gray-900 group-hover:text-rose-600 transition">{b.hostel?.name}</h3>
                                                {b.status !== "cancelled" && (
                                                    <button
                                                        onClick={() => cancel(b._id)}
                                                        className="text-gray-400 hover:text-red-500 transition"
                                                        title="Cancel Booking"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                                        </svg>
                                                    </button>
                                                )}
                                            </div>
                                            <p className="text-gray-500 text-sm mt-1">{b.hostel?.place}</p>
                                        </div>

                                        <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                                            <div className="text-sm text-gray-600">
                                                <div className="flex items-center gap-2">
                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 9v7.5" />
                                                    </svg>
                                                    <span>Feb 20 - Mar 20, 2026</span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-lg font-bold text-gray-900">₹{b.hostel?.price}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

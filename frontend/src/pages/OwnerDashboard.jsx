import { useState, useEffect } from "react";
import API from "../api/api";

export default function OwnerDashboard() {
    const [data, setData] = useState({
        name: "",
        place: "",
        price: "",
        amenities: [],
        images: []
    });
    const [imageInput, setImageInput] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [hostels, setHostels] = useState([]);
    const [bookings, setBookings] = useState([]);

    const amenitiesList = ["Wifi", "Parking", "Laundry", "Mess", "AC", "TV", "Kitchen", "Geyser"];

    const user = JSON.parse(localStorage.getItem("user"));

    const fetchHostels = async () => {
        try {
            const res = await API.get("/hostels/my");
            setHostels(res.data);
        } catch (error) {
            console.error("Error fetching hostels:", error);
        }
    };

    const fetchBookings = async () => {
        try {
            const res = await API.get("/bookings/owner");
            setBookings(res.data);
        } catch (error) {
            console.error("Error fetching bookings:", error);
        }
    }

    useEffect(() => {
        if (user) {
            fetchHostels();
            fetchBookings();
        }
    }, [user]);

    const handleAmenityChange = (e) => {
        const { value, checked } = e.target;
        if (checked) {
            setData({ ...data, amenities: [...data.amenities, value] });
        } else {
            setData({ ...data, amenities: data.amenities.filter(a => a !== value) });
        }
    };

    const addImage = () => {
        if (imageInput.trim()) {
            setData({ ...data, images: [...data.images, imageInput.trim()] });
            setImageInput("");
        }
    };

    const removeImage = (index) => {
        const newImages = data.images.filter((_, i) => i !== index);
        setData({ ...data, images: newImages });
    };

    const startEdit = (hostel) => {
        setEditingId(hostel._id);
        setData({
            name: hostel.name,
            place: hostel.place,
            price: hostel.price,
            amenities: hostel.amenities || [],
            images: hostel.images || []
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setData({ name: "", place: "", price: "", amenities: [], images: [] });
        setImageInput("");
    };

    const submit = async () => {
        try {
            const finalImages = imageInput.trim() ? [...data.images, imageInput.trim()] : data.images;
            const payload = { ...data, images: finalImages };

            if (editingId) {
                await API.put(`/hostels/${editingId}`, payload);
            } else {
                await API.post("/hostels/add", payload);
            }

            cancelEdit();
            fetchHostels();
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || error.message || "Failed to save hostel");
        }
    };

    const deleteHostel = async (id) => {
        if (!window.confirm("Are you sure you want to delete this hostel?")) return;
        try {
            await API.delete(`/hostels/${id}`);
            fetchHostels();
        } catch (error) {
            console.error("Error deleting hostel:", error);
            alert("Failed to delete hostel.");
        }
    };

    const approveBooking = async (id) => {
        try {
            await API.put(`/bookings/approve/${id}`);
            fetchBookings();
        } catch (error) {
            console.error("Error approving booking:", error);
        }
    };

    const rejectBooking = async (id) => {
        if (!window.confirm("Reject this booking request?")) return;
        try {
            await API.put(`/bookings/reject/${id}`);
            fetchBookings();
        } catch (error) {
            console.error("Error rejecting booking:", error);
        }
    }

    return (
        <div className="pt-24 pb-12 min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 border-b pb-6 border-gray-200">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Owner Dashboard</h1>
                        <p className="text-gray-500 mt-2">Manage your listings and booking requests efficiently.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                    {/* Left Column: Form (Adding/Editing) */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-28">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-gray-800">{editingId ? "Edit Property" : "Add New Property"}</h2>
                                {editingId && (
                                    <button onClick={cancelEdit} className="text-sm font-medium text-rose-500 hover:text-rose-600 underline">
                                        Cancel Edit
                                    </button>
                                )}
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Hostel Name</label>
                                    <input
                                        placeholder="e.g. Sunrise Backpackers"
                                        className="w-full border border-gray-300 px-4 py-2.5 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition"
                                        value={data.name}
                                        onChange={(e) => setData({ ...data, name: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Location</label>
                                    <input
                                        placeholder="e.g. Manali, Himachal Pradesh"
                                        className="w-full border border-gray-300 px-4 py-2.5 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition"
                                        value={data.place}
                                        onChange={(e) => setData({ ...data, place: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Price (per night/month)</label>
                                    <input
                                        placeholder="e.g. 1200"
                                        className="w-full border border-gray-300 px-4 py-2.5 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition"
                                        type="number"
                                        value={data.price}
                                        onChange={(e) => setData({ ...data, price: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Images</label>
                                    <div className="flex gap-2 mb-2">
                                        <input
                                            placeholder="Image URL"
                                            className="flex-1 border border-gray-300 px-4 py-2.5 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent outline-none transition"
                                            value={imageInput}
                                            onChange={(e) => setImageInput(e.target.value)}
                                            onKeyDown={(e) => e.key === 'Enter' && addImage()}
                                        />
                                        <button onClick={addImage} className="bg-gray-900 text-white px-4 rounded-lg hover:bg-gray-800 transition">
                                            +
                                        </button>
                                    </div>
                                    {data.images.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {data.images.map((img, idx) => (
                                                <div key={idx} className="relative w-16 h-16 rounded-md overflow-hidden group border border-gray-200">
                                                    <img src={img} alt="preview" className="w-full h-full object-cover" />
                                                    <button
                                                        onClick={() => removeImage(idx)}
                                                        className="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition"
                                                    >
                                                        ✕
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Amenities</label>
                                    <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                                        {amenitiesList.map((amenity) => (
                                            <label key={amenity} className="flex items-center space-x-2 cursor-pointer group">
                                                <div className="relative flex items-center">
                                                    <input
                                                        type="checkbox"
                                                        value={amenity}
                                                        checked={data.amenities.includes(amenity)}
                                                        onChange={handleAmenityChange}
                                                        className="peer h-4 w-4 cursor-pointer appearance-none rounded border border-gray-300 checked:bg-rose-500 checked:border-rose-500 transition-all"
                                                    />
                                                    <svg className="absolute w-2.5 h-2.5 pointer-events-none hidden peer-checked:block text-white left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                                        <polyline points="20 6 9 17 4 12"></polyline>
                                                    </svg>
                                                </div>
                                                <span className="text-sm text-gray-600 group-hover:text-gray-900">{amenity}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={submit}
                                className="w-full mt-8 bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition duration-200"
                            >
                                {editingId ? "Update Property" : "List New Property"}
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Listings and Bookings */}
                    <div className="lg:col-span-2 space-y-12">

                        {/* Bookings Section */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <h2 className="text-2xl font-bold text-gray-900">Booking Requests</h2>
                                <span className="px-3 py-1 bg-rose-100 text-rose-600 text-xs font-bold rounded-full">{bookings.filter(b => b.status === 'pending').length} New</span>
                            </div>

                            {bookings.length === 0 ? (
                                <div className="bg-white p-6 rounded-xl border border-dashed border-gray-300 text-center text-gray-500">
                                    No booking requests yet.
                                </div>
                            ) : (
                                <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead className="bg-gray-50 border-b border-gray-100">
                                                <tr>
                                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Property</th>
                                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Guest</th>
                                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-100">
                                                {bookings.map((b) => (
                                                    <tr key={b._id} className="hover:bg-gray-50 transition">
                                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{b.hostel?.name || "Unknown Property"}</td>
                                                        <td className="px-6 py-4 text-sm text-gray-600">{b.user?.name || "Unknown User"}</td>
                                                        <td className="px-6 py-4">
                                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${b.status === 'approved' ? 'bg-green-100 text-green-800' :
                                                                b.status === 'rejected' ? 'bg-red-100 text-red-800' :
                                                                    b.status === 'cancelled' ? 'bg-gray-100 text-gray-800' :
                                                                        'bg-yellow-100 text-yellow-800'
                                                                }`}>
                                                                {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-right space-x-2">
                                                            {b.status === 'pending' && (
                                                                <>
                                                                    <button
                                                                        onClick={() => approveBooking(b._id)}
                                                                        className="text-green-600 hover:text-green-800 font-semibold text-sm bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-md transition"
                                                                    >
                                                                        Approve
                                                                    </button>
                                                                    <button
                                                                        onClick={() => rejectBooking(b._id)}
                                                                        className="text-red-500 hover:text-red-700 font-semibold text-sm bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-md transition"
                                                                    >
                                                                        Reject
                                                                    </button>
                                                                </>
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

                        {/* Hostels List Section */}
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">My Properties</h2>
                            {hostels.length === 0 ? (
                                <div className="text-center py-10 bg-white rounded-xl border border-dashed border-gray-300">
                                    <p className="text-gray-500">You haven't listed any properties yet.</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {hostels.map(h => (
                                        <div key={h._id} className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-lg transition flex flex-col overflow-hidden group">
                                            <div className="relative h-48 bg-gray-200 overflow-hidden">
                                                <img
                                                    src={h.images && h.images[0] ? h.images[0] : "https://via.placeholder.com/300"}
                                                    alt={h.name}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                                />
                                                <div className="absolute top-2 right-2 flex gap-1">
                                                    <button
                                                        onClick={() => startEdit(h)}
                                                        className="bg-white/90 p-2 rounded-full shadow hover:bg-white text-gray-700 hover:text-blue-600 transition"
                                                        title="Edit"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                                                        </svg>
                                                    </button>
                                                    <button
                                                        onClick={() => deleteHostel(h._id)}
                                                        className="bg-white/90 p-2 rounded-full shadow hover:bg-white text-gray-700 hover:text-red-600 transition"
                                                        title="Delete"
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="p-4 flex-1 flex flex-col">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h3 className="font-bold text-lg text-gray-900 line-clamp-1">{h.name}</h3>
                                                    <span className="font-bold text-rose-500">₹{h.price}</span>
                                                </div>
                                                <div className="flex justify-between items-center mb-4">
                                                    <p className="text-gray-500 text-sm line-clamp-1">📍 {h.place}</p>
                                                    <span className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-full tracking-wider ${h.status === 'approved' ? 'bg-green-100 text-green-700' :
                                                        h.status === 'rejected' ? 'bg-red-100 text-red-700' :
                                                            'bg-amber-100 text-amber-700'
                                                        }`}>
                                                        {h.status || 'pending'}
                                                    </span>
                                                </div>

                                                <div className="mt-auto pt-4 border-t border-gray-100 flex flex-wrap gap-1">
                                                    {h.amenities && h.amenities.slice(0, 3).map(a => (
                                                        <span key={a} className="text-[10px] uppercase tracking-wide bg-gray-50 text-gray-600 px-2 py-1 rounded-full font-medium">{a}</span>
                                                    ))}
                                                    {h.amenities && h.amenities.length > 3 && (
                                                        <span className="text-[10px] text-gray-400 px-1 self-center">+{h.amenities.length - 3} more</span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

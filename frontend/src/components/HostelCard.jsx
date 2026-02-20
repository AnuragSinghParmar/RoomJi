import { Link } from "react-router-dom";

export default function HostelCard({ hostel, isBooked }) {
    return (
        <div className="group flex flex-col gap-3 w-full bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-200">
                <img
                    src={hostel.images && hostel.images.length > 0 ? hostel.images[0] : "https://via.placeholder.com/300"}
                    alt={hostel.name}
                    className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />

                {isBooked && (
                    <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                        Booked
                    </div>
                )}

                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-md">
                    {/* Heart icon placeholder for future wishlist feature */}
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-gray-500 hover:text-red-500 transition">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                </div>

                <div className="absolute bottom-3 right-3 bg-white/95 px-2 py-1 rounded-lg shadow-sm flex items-center gap-1">
                    <span className="text-xs font-bold">⭐ 4.8</span>
                </div>
            </div>

            <div className="p-4 flex flex-col gap-1">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-gray-900 leading-tight group-hover:text-red-500 transition">{hostel.name}</h3>
                </div>

                <p className="text-sm text-gray-500 leading-tight flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                    </svg>
                    {hostel.place}
                </p>

                <div className="mt-3 flex items-center justify-between">
                    <div className="flex flex-col">
                        <span className="text-xs text-gray-400">Total Price</span>
                        <div className="flex items-baseline gap-1">
                            <span className="font-extrabold text-xl text-gray-900">₹{hostel.price}</span>
                        </div>
                    </div>
                    <button className="bg-red-50 text-red-500 px-4 py-2 rounded-lg text-sm font-bold group-hover:bg-red-500 group-hover:text-white transition">
                        View
                    </button>
                </div>
            </div>

            <Link
                to={`/hostel/${hostel._id}`}
                className="absolute inset-0"
                aria-label={`View details for ${hostel.name}`}
            />
        </div>
    );
}

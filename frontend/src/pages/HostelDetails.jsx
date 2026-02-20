import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/api";

const AmenityIcon = ({ name }) => {
    const iconClass = "w-6 h-6 text-gray-600";
    switch (name.toLowerCase()) {
        case "wifi":
            return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 0 1 7.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 0 1 1.06 0Z" /></svg>;
        case "tv":
            return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125Z" /></svg>;
        case "kitchen":
            return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" /></svg>; // Fire icon for kitchen/stove
        case "ac":
        case "air conditioning":
            return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.156 6.32a15.996 15.996 0 0 0-4.649 4.763m0 0c-.67.67-1.42 1.61-2.02 2.39" /><path strokeLinecap="round" strokeLinejoin="round" d="M6.375 9a2.25 2.25 0 0 0-2.25 2.25c0 1.243 1.008 2.25 2.25 2.25.926 0 1.705-.561 2.053-1.353" /></svg>;
        case "parking":
            return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>;
        case "laundry":
            return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" /></svg>; // Reuse parking/machine like icon or a proper tshirt icon if avaialble, simplifying for now
        case "mess":
            return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" /></svg>; // Cutlery
        case "geyser":
            return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" /></svg>; // Fire / Heat
        default:
            return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" /></svg>;
    }
}

export default function HostelDetails() {
    const { id } = useParams();
    const [hostel, setHostel] = useState({});
    const [reviews, setReviews] = useState([]);
    const [comment, setComment] = useState("");
    const [userBooking, setUserBooking] = useState(null);
    const user = JSON.parse(localStorage.getItem("user"));

    const fetchData = async () => {
        try {
            const res = await API.get(`/hostels/${id}`);
            setHostel(res.data);

            const rev = await API.get(`/reviews/${id}`);
            setReviews(rev.data);

            const bookingsRes = await API.get("/bookings/user");
            const myBooking = bookingsRes.data.find(b => b?.hostel?._id === id && (b.status === "pending" || b.status === "approved"));
            if (myBooking) setUserBooking(myBooking);

        } catch (error) {
            console.error("Error fetching data:", error);
        }
    };

    useEffect(() => { fetchData(); }, [id]);

    const book = async () => {
        try {
            await API.post(`/bookings/${id}`);
            alert("Booking requested");
            fetchData(); // Refresh to get the new booking status
        } catch (error) {
            alert("Error requesting booking");
            console.error(error);
        }
    };

    const submitReview = async () => {
        try {
            await API.post(`/reviews/${id}`, {
                comment,
                rating: 5
            });
            setComment("");
            fetchData();
        } catch (error) {
            console.error("Error submitting review:", error);
        }
    };

    // Helper for grid images
    const images = hostel?.images || [];
    const mainImage = images[0] || "https://via.placeholder.com/800x500?text=No+Image";
    const subImages = images.slice(1, 5);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans text-gray-900">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold mb-2">{hostel?.name}</h1>
                <div className="flex items-center text-sm font-medium text-gray-800 underline">
                    <span className="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-rose-500">
                            <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                        </svg>
                        {(reviews.length > 0 ? (reviews.reduce((acc, r) => acc + (r.rating || 5), 0) / reviews.length).toFixed(1) : "New")}
                    </span>
                    <span className="mx-2">·</span>
                    <span>{reviews.length} reviews</span>
                    <span className="mx-2">·</span>
                    <span>{hostel?.place}</span>
                </div>
            </div>

            {/* Image Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2 rounded-xl overflow-hidden h-[300px] md:h-[450px] mb-12">
                <div className="col-span-2 row-span-2 relative cursor-pointer hover:opacity-95 transition">
                    <img src={mainImage} className="w-full h-full object-cover" alt="Main" />
                </div>
                <div className="col-span-1 md:grid md:grid-rows-2 gap-2 hidden">
                    <div className="relative cursor-pointer hover:opacity-95 transition h-full">
                        <img src={subImages[0] || "https://via.placeholder.com/400"} className="w-full h-full object-cover" alt="Sub 1" />
                    </div>
                    <div className="relative cursor-pointer hover:opacity-95 transition h-full">
                        <img src={subImages[1] || "https://via.placeholder.com/400"} className="w-full h-full object-cover" alt="Sub 2" />
                    </div>
                </div>
                <div className="col-span-1 md:grid md:grid-rows-2 gap-2 hidden">
                    <div className="relative cursor-pointer hover:opacity-95 transition h-full">
                        <img src={subImages[2] || "https://via.placeholder.com/400"} className="w-full h-full object-cover" alt="Sub 3" />
                    </div>
                    <div className="relative cursor-pointer hover:opacity-95 transition h-full">
                        <img src={subImages[3] || "https://via.placeholder.com/400"} className="w-full h-full object-cover" alt="Sub 4" />
                    </div>
                </div>
            </div>

            {/* Content Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                {/* Left Column: Details */}
                <div className="col-span-2">
                    <div className="flex justify-between items-center border-b pb-6 mb-6">
                        <div>
                            <h2 className="text-2xl font-semibold mb-1">Hosted by {hostel?.owner?.name || "Owner"}</h2>
                            <p className="text-gray-500">Superhost · 5 years hosting</p>
                        </div>
                        <div className="bg-black text-white h-12 w-12 rounded-full flex items-center justify-center font-bold text-lg">
                            {(hostel?.owner?.name || "O").charAt(0).toUpperCase()}
                        </div>
                    </div>

                    {/* Highlights */}
                    <div className="py-2 border-b pb-6 mb-6">
                        <div className="flex items-start gap-4 mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-800">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                            </svg>
                            <div>
                                <h3 className="font-semibold text-gray-900">Self check-in</h3>
                                <p className="text-gray-500 text-sm">Check yourself in with the lockbox.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-800">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <div>
                                <h3 className="font-semibold text-gray-900">Great location</h3>
                                <p className="text-gray-500 text-sm">100% of recent guests gave the location a 5-star rating.</p>
                            </div>
                        </div>
                    </div>

                    <div className="py-4 border-b pb-8 mb-8">
                        <h3 className="text-2xl font-semibold mb-4">About this place</h3>
                        <p className="text-gray-700 leading-relaxed text-lg">
                            {hostel?.description || "Experience the charm of this cozy hostel. Perfect for students and travelers, offering a blend of comfort and convenience. Located near the city center with easy access to public transport."}
                        </p>
                    </div>

                    <div className="py-4 border-b pb-8 mb-8">
                        <h3 className="text-2xl font-semibold mb-6">What this place offers</h3>
                        <div className="grid grid-cols-2 gap-y-4">
                            {hostel?.amenities && hostel.amenities.length > 0 ? (
                                hostel.amenities.map((amenity, idx) => (
                                    <div key={idx} className="flex items-center gap-3 text-gray-700 capitalize">
                                        <AmenityIcon name={amenity} />
                                        <span className="text-base">{amenity}</span>
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-500">No specific amenities listed.</p>
                            )}
                        </div>
                    </div>

                    {/* Reviews */}
                    <div className="py-4">
                        <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-black">
                                <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                            </svg>
                            {(reviews.length > 0 ? (reviews.reduce((acc, r) => acc + (r.rating || 5), 0) / reviews.length).toFixed(1) : "New")} · {reviews.length} reviews
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                            {reviews.length > 0 ? reviews.map((r, idx) => (
                                <div key={idx}>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="bg-gray-200 h-10 w-10 rounded-full flex items-center justify-center font-bold text-gray-500 text-sm">
                                            {r.user?.name?.[0]?.toUpperCase() || "U"}
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">{r.user?.name || "User"}</p>
                                            <p className="text-gray-500 text-sm">February 2026</p>
                                        </div>
                                    </div>
                                    <p className="text-gray-700">{r.comment}</p>
                                </div>
                            )) : (
                                <p className="text-gray-500 col-span-2">No reviews yet. Be the first to review!</p>
                            )}
                        </div>

                        {/* Review Input */}
                        <div className="border border-gray-200 rounded-xl p-6 bg-gray-50">
                            <h4 className="font-semibold mb-2">Share your experience</h4>
                            <textarea
                                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
                                rows="3"
                                placeholder="How was your stay?"
                                value={comment}
                                onChange={e => setComment(e.target.value)}
                            />
                            <div className="mt-3 flex justify-end">
                                <button
                                    onClick={submitReview}
                                    className="bg-black text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                    disabled={!comment.trim()}
                                >
                                    Post Review
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Sticky Booking Card */}
                <div className="col-span-1">
                    <div className="sticky top-24 border border-gray-200 rounded-xl shadow-[0_6px_16px_rgba(0,0,0,0.12)] p-6 bg-white">
                        <div className="flex justify-between items-end mb-6">
                            <div>
                                <span className="text-2xl font-bold">₹{hostel?.price}</span>
                                <span className="text-gray-600"> month</span>
                            </div>
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                                <span className="font-bold text-black">★ {(reviews.length > 0 ? (reviews.reduce((acc, r) => acc + (r.rating || 5), 0) / reviews.length).toFixed(1) : "New")}</span>
                                <span className="underline">{reviews.length} reviews</span>
                            </div>
                        </div>

                        <div className="border border-gray-400 rounded-lg mb-4">
                            <div className="flex border-b border-gray-400">
                                <div className="flex-1 p-3 border-r border-gray-400">
                                    <div className="text-[10px] font-bold uppercase tracking-wider text-gray-600">Check-in</div>
                                    <div className="text-sm">20 Feb</div>
                                </div>
                                <div className="flex-1 p-3">
                                    <div className="text-[10px] font-bold uppercase tracking-wider text-gray-600">Check-out</div>
                                    <div className="text-sm">20 Mar</div>
                                </div>
                            </div>
                            <div className="p-3">
                                <div className="text-[10px] font-bold uppercase tracking-wider text-gray-600">Guests</div>
                                <div className="text-sm">1 guest</div>
                            </div>
                        </div>

                        {userBooking ? (
                            userBooking.status === "approved" ? (
                                <div className="bg-green-100 p-4 rounded-lg text-center border border-green-200 mt-2">
                                    <p className="font-bold text-green-800 text-lg">Booked</p>
                                    <p className="text-sm text-green-600">Your stay is confirmed!</p>
                                </div>
                            ) : (
                                <div className="bg-yellow-50 p-4 rounded-lg text-center border border-yellow-200 mt-2">
                                    <p className="font-semibold text-yellow-800">Pending Approval</p>
                                    <p className="text-sm text-yellow-600">Waiting for host to confirm.</p>
                                </div>
                            )
                        ) : (
                            <button
                                onClick={book}
                                className="w-full bg-rose-600 text-white font-bold text-lg py-3 rounded-lg hover:bg-rose-700 transition active:scale-95"
                            >
                                Reserve
                            </button>
                        )}

                        {!userBooking && (
                            <>
                                <p className="text-center text-sm text-gray-500 mt-4">You won't be charged yet</p>
                                <div className="mt-6 flex justify-between text-gray-600">
                                    <span className="underline">₹{hostel?.price} x 1 month</span>
                                    <span>₹{hostel?.price}</span>
                                </div>
                                <div className="mt-2 flex justify-between text-gray-600">
                                    <span className="underline">Service fee</span>
                                    <span>₹0</span>
                                </div>
                                <div className="border-t border-gray-200 my-4"></div>
                                <div className="flex justify-between font-bold text-lg text-gray-800">
                                    <span>Total</span>
                                    <span>₹{hostel?.price}</span>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}


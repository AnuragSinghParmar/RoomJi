import { useState, useEffect, useRef } from "react";
import API from "../api/api";
import HostelCard from "../components/HostelCard";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
    const [place, setPlace] = useState("");
    const [hostels, setHostels] = useState([]);
    const [userBookings, setUserBookings] = useState([]);
    const containerRef = useRef();

    const fetchHostels = async () => {
        try {
            const res = await API.get(`/hostels?place=${place}`);
            setHostels(res.data);
        } catch (error) {
            console.error("Failed to fetch hostels", error);
        }
    };

    const fetchUserBookings = async () => {
        try {
            const user = JSON.parse(localStorage.getItem("user"));
            if (user) {
                const res = await API.get("/bookings/user");
                setUserBookings(res.data);
            }
        } catch (error) {
            console.error("Failed to fetch user bookings", error);
        }
    };

    useEffect(() => {
        fetchHostels();
        fetchUserBookings();
    }, []);

    useGSAP(() => {
        if (hostels.length > 0) {
            const cards = gsap.utils.toArray(".hostel-card");
            cards.forEach((card, index) => {
                gsap.fromTo(
                    card,
                    {
                        opacity: 0,
                        y: 20,
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.6,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: card,
                            start: "top 90%",
                            toggleActions: "play none none reverse",
                        },
                    }
                );
            });
        }
    }, { dependencies: [hostels], scope: containerRef });

    const isBooked = (hostelId) => {
        return userBookings.some(b => b?.hostel?._id === hostelId && b.status === 'approved');
    };

    return (
        <div className="min-h-screen bg-white" ref={containerRef}>

            {/* Hero Section */}
            <div className="relative h-[600px] flex items-center justify-center text-center px-4 overflow-hidden">
                {/* Background Image with Overlay */}
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: 'url("https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=2069&auto=format&fit=crop")', // Authentic Hostel Vibe
                    }}
                ></div>
                <div className="absolute inset-0 bg-black/50 z-0"></div>

                <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight drop-shadow-lg">
                        Compare Hostel Prices with 1 Click
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 mb-10 font-medium drop-shadow-md">
                        Find the best prices from Hostelworld, Booking and more. Save money every time.
                    </p>

                    {/* Integrated Search Bar Pill */}
                    <div className="bg-white p-2 rounded-full shadow-2xl flex flex-col md:flex-row w-full max-w-3xl items-center gap-2">
                        <div className="flex-1 px-6 w-full md:w-auto h-14 flex items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#9ca3af" className="w-6 h-6 mr-3 flex-shrink-0">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                            </svg>
                            <input
                                placeholder="Where do you want to go?"
                                className="w-full text-gray-800 text-lg outline-none placeholder-gray-400 font-medium"
                                onChange={(e) => setPlace(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && fetchHostels()}
                            />
                        </div>
                        <button
                            onClick={fetchHostels}
                            className="bg-red-500 hover:bg-red-600 text-white px-8 h-12 md:h-12 rounded-full font-bold text-lg transition shadow-lg w-full md:w-auto flex items-center justify-center gap-2 whitespace-nowrap"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                            </svg>
                            Find Your Perfect Hostel here
                        </button>
                    </div>

                    {/* Trust Signals */}
                    <div className="mt-8 flex items-center gap-3 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10">
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-300 overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                                </div>
                            ))}
                        </div>
                        <p className="text-white text-xs font-semibold">Trusted by millions of backpackers & solo travelers</p>
                    </div>
                </div>
            </div>

            {/* Special Filters Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2 font-serif">We created special Filters for YOU</h2>
                    <p className="text-gray-500 text-lg font-medium">Made for your kind of trip</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Image */}
                    <div className="rounded-3xl overflow-hidden shadow-2xl h-[500px] relative group">
                        <img
                            src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop"
                            alt="Lifestyle"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                            <p className="text-white font-bold text-2xl">Experience the world together.</p>
                        </div>
                    </div>

                    {/* Right Filters List */}
                    <div className="space-y-6">
                        {[
                            { label: "Women-Only Hostels", color: "bg-orange-100 text-orange-600", icon: "👩" },
                            { label: "Party Hostels", color: "bg-green-100 text-green-600", icon: "🍻" },
                            { label: "Couple Friendly", color: "bg-pink-100 text-pink-600", icon: "❤️" },
                            { label: "Social Hostels for Solo-Traveler", color: "bg-blue-100 text-blue-600", icon: "🙋‍♂️" },
                            { label: "Privacy Curtains", color: "bg-indigo-100 text-indigo-600", icon: "🛌" },
                            { label: "Digital Nomads", color: "bg-purple-100 text-purple-600", icon: "💻" },
                        ].map((filter, idx) => (
                            <div key={idx} className="flex items-center p-4 rounded-2xl hover:bg-gray-50 border border-transparent hover:border-gray-200 transition cursor-pointer group">
                                <div className={`w-12 h-12 rounded-full ${filter.color} flex items-center justify-center text-xl mr-4 group-hover:scale-110 transition`}>
                                    {filter.icon}
                                </div>
                                <span className="text-xl font-bold text-gray-800">{filter.label}</span>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 ml-auto text-gray-300 group-hover:text-red-500 transition">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                </svg>
                            </div>
                        ))}

                        <button
                            onClick={() => document.getElementById('hostels-grid').scrollIntoView({ behavior: 'smooth' })}
                            className="w-full mt-8 bg-red-500 hover:bg-red-600 text-white font-bold py-4 rounded-xl shadow-lg transition transform hover:-translate-y-1 flex items-center justify-center gap-2 text-lg"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                            </svg>
                            Try the Filters: Search for Hostels
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div id="hostels-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 bg-gray-50/50 rounded-t-[3rem]">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-gray-900">Top Rated Hostels</h2>
                    <p className="text-gray-500 mt-2">Book your bed before they are gone</p>
                </div>

                {hostels.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {hostels.map((h) => (
                            <div key={h._id} className="hostel-card">
                                <HostelCard hostel={h} isBooked={isBooked(h._id)} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <div className="inline-block p-6 rounded-full bg-red-50 mb-4 animate-bounce">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-red-400">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 16.318A4.486 4.486 0 0 0 12.016 15a4.486 4.486 0 0 0-3.198 1.318M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">No places found</h3>
                        <p className="text-gray-500 mt-2">Try searching for a different location.</p>
                        <button
                            onClick={() => { setPlace(''); fetchHostels(); }}
                            className="mt-6 text-red-500 font-bold hover:underline"
                        >
                            Clear search
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

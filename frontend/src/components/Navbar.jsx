import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
    const user = JSON.parse(localStorage.getItem("user"));
    const navigate = useNavigate();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const logout = () => {
        localStorage.removeItem("user");
        setIsDropdownOpen(false);
        navigate("/login");
    };

    return (
        <nav className="fixed top-0 w-full z-50 bg-white shadow-sm font-sans">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-1">
                        <span className="text-2xl font-extrabold text-red-500 tracking-tight">Room<span className="text-red-300">Ji</span></span>
                    </Link>

                    {/* User Menu */}
                    <div className="flex items-center gap-4">
                        {!user ? (
                            <Link to="/login" className="flex items-center gap-2 text-gray-500 hover:text-red-500 transition">
                                <span className="font-semibold">Login</span>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                </svg>
                            </Link>
                        ) : (
                            <div className="relative">
                                <button
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    className="flex items-center gap-2 text-gray-700 hover:text-red-500 focus:outline-none"
                                >
                                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200 text-red-500 font-bold">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="font-medium hidden md:block">{user.name}</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}>
                                        <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                                    </svg>
                                </button>

                                {/* Dropdown */}
                                {isDropdownOpen && (
                                    <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-lg shadow-xl py-2 z-50 animate-fade-in">
                                        <Link
                                            to="/profile"
                                            className="block px-4 py-2 hover:bg-gray-50 text-left w-full text-gray-700"
                                            onClick={() => setIsDropdownOpen(false)}
                                        >
                                            My Profile
                                        </Link>
                                        {user.role === 'owner' && (
                                            <Link
                                                to="/owner"
                                                className="block px-4 py-2 hover:bg-gray-50 text-left w-full text-gray-700"
                                                onClick={() => setIsDropdownOpen(false)}
                                            >
                                                Owner Dashboard
                                            </Link>
                                        )}
                                        {user.role === 'admin' && (
                                            <Link
                                                to="/admin"
                                                className="block px-4 py-2 hover:bg-gray-50 text-left w-full text-gray-700"
                                                onClick={() => setIsDropdownOpen(false)}
                                            >
                                                Admin
                                            </Link>
                                        )}
                                        <div className="border-t my-1"></div>
                                        <button
                                            onClick={logout}
                                            className="block px-4 py-2 hover:bg-gray-50 text-left w-full text-red-500 font-semibold"
                                        >
                                            Log out
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Mobile menu button placeholder */}
                        <button className="lg:hidden p-2 text-gray-600">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

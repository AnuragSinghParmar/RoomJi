import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Top Section: Links Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 border-b border-gray-800 pb-12">

                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-1">
                        <Link to="/" className="flex items-center gap-1 mb-4">
                            <span className="text-2xl font-extrabold text-white tracking-tight">Hostel<span className="text-rose-500">Z</span></span>
                        </Link>
                        <p className="text-sm text-gray-400 mb-6">
                            Comparing prices from top booking sites to help you save money on every trip.
                        </p>
                        <div className="flex gap-4">
                            {/* Social Icons Placeholder */}
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="w-8 h-8 bg-gray-800 rounded-full hover:bg-rose-500 transition cursor-pointer flex items-center justify-center">
                                    <span className="text-xs text-white">★</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Column 2 */}
                    <div>
                        <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-wider">Company</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-white transition">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition">Careers</a></li>
                            <li><a href="#" className="hover:text-white transition">Press</a></li>
                            <li><a href="#" className="hover:text-white transition">Blog</a></li>
                        </ul>
                    </div>

                    {/* Column 3 */}
                    <div>
                        <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-wider">Support</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                            <li><a href="#" className="hover:text-white transition">Safety Information</a></li>
                            <li><a href="#" className="hover:text-white transition">Cancellation Options</a></li>
                            <li><a href="#" className="hover:text-white transition">Report a Concern</a></li>
                        </ul>
                    </div>

                    {/* Column 4 */}
                    <div>
                        <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-wider">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} HostelZ.com. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <span>English (US)</span>
                        <span>₹ INR</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

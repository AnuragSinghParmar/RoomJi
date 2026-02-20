import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import OwnerDashboard from "./pages/OwnerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import HostelDetails from "./pages/HostelDetails";
import Profile from "./pages/Profile";
import RequireAuth from "./components/RequireAuth";

import Footer from "./components/Footer";

export default function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/hostel/:id" element={
                    <RequireAuth>
                        <HostelDetails />
                    </RequireAuth>
                } />
                <Route path="/profile" element={<Profile />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/owner" element={<OwnerDashboard />} />
                <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    );
}

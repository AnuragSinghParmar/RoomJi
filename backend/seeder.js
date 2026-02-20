const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");
const Hostel = require("./models/Hostel");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const seedData = async () => {
    try {
        await User.deleteMany();
        await Hostel.deleteMany();

        console.log("Data Destroyed...");



        const bcrypt = require("bcryptjs");
        const adminPassword = await bcrypt.hash("admin", 10);
        const userPassword = await bcrypt.hash("malik", 10);
        const ownerPassword = await bcrypt.hash("owner", 10);

        const adminUser = await User.create({
            name: "Admin",
            email: "admin@hostel.com",
            password: adminPassword,
            role: "admin"
        });

        const userUser = await User.create({
            name: "Malik",
            email: "malik@hostel.com",
            password: userPassword,
            role: "user"
        });

        const OwnerUser = await User.create({
            name: "Anurag",
            email: "owner@hostel.com",
            password: ownerPassword,
            role: "owner"
        });



        console.log("Admin User Created: admin@hostel.com / admin");

        const hostels = [
            {
                name: "Backpacker's Paradise",
                place: "Goa",
                price: 500,
                amenities: ["WiFi", "AC", "Pool"],
                images: ["https://images.unsplash.com/photo-1555854877-bab0e564b8d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1469&q=80"],
                owner: adminUser._id,
                status: "approved"
            },
            {
                name: "Mountain View Hostel",
                place: "Manali",
                price: 800,
                amenities: ["WiFi", "Heater", "Bonfire"],
                images: ["https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"],
                owner: OwnerUser._id,
                status: "approved"
            },
            {
                name: "City Center Dorms",
                place: "Bangalore",
                price: 600,
                amenities: ["WiFi", "Laundry", "Cafe"],
                images: ["https://images.unsplash.com/photo-1520277739336-7bf67edfa768?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"],
                owner: OwnerUser._id,
                status: "approved"
            },
            {
                name: "Beachside Bunks",
                place: "Varkala",
                price: 700,
                amenities: ["WiFi", "Sea View", "Yoga"],
                images: ["https://images.unsplash.com/photo-1445019980597-93fa8acb246c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1474&q=80"],
                owner: OwnerUser._id,
                status: "approved"
            },
            {
                name: "Historic Heritage Hostel",
                place: "Jaipur",
                price: 450,
                amenities: ["WiFi", "Rooftop", "Breakfast"],
                images: ["https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1425&q=80"],
                owner: OwnerUser._id,
                status: "approved"
            },
            {
                name: "Lakeside Retreat",
                place: "Udaipur",
                price: 550,
                amenities: ["WiFi", "Lake View", "Boat Ride"],
                images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"],
                owner: OwnerUser._id,
                status: "approved"
            },
            {
                name: "Forest Hideaway",
                place: "Coorg",
                price: 900,
                amenities: ["WiFi", "Trekking", "Campfire"],
                images: ["https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"],
                owner: OwnerUser._id,
                status: "approved"
            },
            {
                name: "Urban Jungle Hostel",
                place: "Mumbai",
                price: 1000,
                amenities: ["WiFi", "AC", "Coworking"],
                images: ["https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1474&q=80"],
                owner: OwnerUser._id,
                status: "approved"
            },
            {
                name: "Temple Town Stay",
                place: "Hampi",
                price: 400,
                amenities: ["WiFi", "Cycle Rental", "Guide"],
                images: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"],
                owner: OwnerUser._id,
                status: "approved"
            },
            {
                name: "Hilltop Haven",
                place: "Munnar",
                price: 750,
                amenities: ["WiFi", "Tea Garden", "Trekking"],
                images: ["https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"],
                owner: adminUser._id,
                status: "approved"
            }
        ];

        await Hostel.insertMany(hostels);
        console.log("10 Hostels Imported!");

        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

seedData();

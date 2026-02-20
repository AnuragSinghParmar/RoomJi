const User = require("../models/User");
const Hostel = require("../models/Hostel");

exports.getUsers = async (req, res) => {
    const users = await User.find();
    res.json(users);
};

exports.deleteUser = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
};

exports.changeRole = async (req, res) => {
    const { role } = req.body;

    const user = await User.findByIdAndUpdate(
        req.params.id,
        { role },
        { new: true }
    );

    res.json({ message: "Role updated", user });
};

exports.getPendingHostels = async (req, res) => {
    const hostels = await Hostel.find({ status: "pending" }).populate("owner", "name email");
    res.json(hostels);
};

exports.updateHostelStatus = async (req, res) => {
    const { status } = req.body;
    const hostel = await Hostel.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
    );
    res.json({ message: "Hostel status updated", hostel });
};

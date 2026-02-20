const express = require("express");
const router = express.Router();
const {
    getUsers,
    deleteUser,
    changeRole,
    getPendingHostels,
    updateHostelStatus
} = require("../controllers/adminController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.get("/users", auth, role("admin"), getUsers);
router.delete("/users/:id", auth, role("admin"), deleteUser);
router.put("/users/:id/role", auth, role("admin"), changeRole);

router.get("/hostels/pending", auth, role("admin"), getPendingHostels);
router.put("/hostels/:id/status", auth, role("admin"), updateHostelStatus);

module.exports = router;

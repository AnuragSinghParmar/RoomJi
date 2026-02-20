const express = require("express");
const router = express.Router();
const {
    getHostels,
    getMyHostels,
    getHostelById,
    addHostel,
    updateHostel,
    deleteHostel
} = require("../controllers/hostelController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.get("/my", auth, role("owner"), getMyHostels);
router.get("/", getHostels);

router.post("/add", auth, role("owner"), addHostel);
router.get("/:id", getHostelById);
router.put("/:id", auth, role("owner"), updateHostel);
router.delete("/:id", auth, role("owner"), deleteHostel);

module.exports = router;

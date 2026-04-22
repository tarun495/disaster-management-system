const express = require("express");
const router = express.Router();
const Report = require("../models/Report");
const auth = require("../middleware/auth");

// Get all reports (admin only)
router.get("/all", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ msg: "Access denied" });
  try {
    const reports = await Report.find().populate("user_id");
    res.json(reports);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Update report status
router.post("/update", auth, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ msg: "Access denied" });
  try {
    await Report.findByIdAndUpdate(req.body.id, { status: req.body.status });
    res.json({ msg: "Status updated" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;

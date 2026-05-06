const express = require("express");
const router = express.Router();

// Create complaint
router.post("/", (req, res) => {
  res.json({ message: "Complaint submitted" });
});

// Get complaints
router.get("/", (req, res) => {
  res.json({ message: "All complaints" });
});

module.exports = router;
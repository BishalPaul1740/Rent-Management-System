const express = require("express");
const router = express.Router();

// Add rent record
router.post("/", (req, res) => {
  res.json({ message: "Rent recorded" });
});

// Get rent records
router.get("/", (req, res) => {
  res.json({ message: "All rent records" });
});

module.exports = router;
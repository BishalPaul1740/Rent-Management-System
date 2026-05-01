const express = require("express");
const router = express.Router();

// Get all users
router.get("/", (req, res) => {
  res.json({ message: "Get all users" });
});

// Get single user
router.get("/:id", (req, res) => {
  res.json({ message: `Get user with id ${req.params.id}` });
});

module.exports = router;
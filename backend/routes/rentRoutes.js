const express = require("express");
const router = express.Router();
const rentController = require("../controller/rentController");

// Add rent record
router.post(
  "/",
  rentController.createRent
);

// Get rent records
// router.get("/", (req, res) => {
//   res.json({ message: "All rent records" });
// });
router.get(
  "/",
  rentController.getAllRents
);

module.exports = router;
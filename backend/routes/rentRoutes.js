const express = require("express");
const router = express.Router();
const rentController = require("../controller/rentController");
const { protect, authorize }
= require("../middlewares/authMiddleware");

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

router.get(
  "/tenant",
  protect,
  authorize("tenant"),
  rentController.getTenantRents
);

module.exports = router;
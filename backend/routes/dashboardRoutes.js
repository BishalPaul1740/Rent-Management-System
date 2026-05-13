const express = require("express");

const router = express.Router();

const dashboardController = require("../controller/dashboardController");

const { protect, authorize } = require("../middlewares/authMiddleware");

// Owner dashboard
router.get(
  "/owner",
  protect,
  authorize("owner"),
  dashboardController.getOwnerDashboard
);

module.exports = router;
const express = require("express");

const router = express.Router();

const {
  createComplaint,
  getOwnerComplaints,
} = require("../controller/complaintController");

const { protect, authorize } = require("../middlewares/authMiddleware");


// TENANT CREATES COMPLAINT
router.post(
  "/create",
  protect,
  authorize("tenant"),
  createComplaint
);


// OWNER GETS ALL COMPLAINTS
router.get(
  "/owner",
  protect,
  authorize("owner"),
  getOwnerComplaints
);

module.exports = router;
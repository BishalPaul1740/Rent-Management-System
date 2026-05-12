const express = require("express");

const router = express.Router();

const complaintController =
require("../controller/complaintController");

const {
  protect,
  authorize,
} = require("../middlewares/authMiddleware");


// ==========================
// CREATE COMPLAINT
// ==========================

router.post(

  "/create",

  protect,

  authorize("tenant"),

  complaintController.createComplaint
);


// ==========================
// OWNER COMPLAINTS
// ==========================

router.get(

  "/owner",

  protect,

  authorize("owner"),

  complaintController.getOwnerComplaints
);


// ==========================
// TENANT COMPLAINTS
// ==========================

router.get(

  "/tenant",

  protect,

  authorize("tenant"),

  complaintController.getTenantComplaints
);


// ==========================
// UPDATE STATUS
// ==========================

router.patch(

  "/:id",

  protect,

  authorize("owner"),

  complaintController.updateComplaintStatus
);

module.exports = router;
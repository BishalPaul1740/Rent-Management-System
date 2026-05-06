const express = require("express");
const router = express.Router();

const propertyController = require("../controller/propertyController");


//TEST AUTH MIDDLEWARE - TEMPORARY
const { protect, authorize } = require("../middlewares/authMiddleware");

router.post(
  "/create-property",
  protect,
  authorize("owner"),propertyController.createProperty)


router.post(
  "/:id/add-tenant",// id is the id of property of the owner
  protect,
  authorize("owner"),propertyController.addTenant)

module.exports = router;


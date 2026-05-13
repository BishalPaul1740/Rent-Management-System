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

router.get(
  "/owner-properties",
  protect,
  authorize("owner"),
  propertyController.getOwnerProperties
);

router.get(
  "/tenant-property",
  protect,
  authorize("tenant"),
  propertyController.getTenantProperty
);

router.get(
  "/:id",
  protect,
  authorize("owner"),
  propertyController.getPropertyById
);



module.exports = router;


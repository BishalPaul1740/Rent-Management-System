const express = require("express");

const router = express.Router();

const paymentController = require("../controller/paymentController");


// CREATE ORDER
router.post(
  "/create-order/:rentId",
  paymentController.createOrder
);


// VERIFY PAYMENT
router.post(
  "/verify",
  paymentController.verifyPayment
);


// GET PAYMENT HISTORY
router.get(
  "/history",
  paymentController.getPaymentHistory
);

module.exports = router;
// const express = require("express");

// const router = express.Router();

// const paymentController = require("../controller/paymentController");


// // CREATE ORDER
// router.post(
//   "/create-order/:rentId",
//   paymentController.createOrder
// );


// // VERIFY PAYMENT
// router.post(
//   "/verify",
//   paymentController.verifyPayment
// );


// // GET PAYMENT HISTORY
// router.get(
//   "/history",
//   paymentController.getPaymentHistory
// );

// module.exports = router;


const express = require("express");

const router = express.Router();

const paymentController =
require("../controller/paymentController");

const {
  protect,
  authorize,
} = require("../middlewares/authMiddleware");


// CREATE ORDER

router.post(

  "/create-order",

  protect,

  authorize("tenant"),

  paymentController.createOrder
);


// VERIFY PAYMENT

router.post(

  "/verify",

  protect,

  authorize("tenant"),

  paymentController.verifyPayment
);

module.exports = router;

router.get(

  "/history",

  protect,

  authorize("tenant"),

  paymentController.getPaymentHistory
);
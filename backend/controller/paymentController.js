const crypto = require("crypto");

const razorpay = require("../config/razorpay");

const Payment = require("../models/payment.model");
const Rent = require("../models/rent.model");


// ==========================
// CREATE ORDER
// ==========================

exports.createOrder = async (req, res) => {
  try {
    const { rentId } = req.body;

    const rent = await Rent.findById(rentId);

    if (!rent) {
      return res.status(404).json({
        success: false,
        message: "Rent record not found",
      });
    }

    if (rent.status === "paid") {
      return res.status(400).json({
        success: false,
        message: "Rent already paid",
      });
    }

    const options = {
      amount: rent.amount * 100,
      currency: "INR",
      receipt: `rent_${rent._id}`,
    };

    const order = await razorpay.orders.create(options);

    const payment = await Payment.create({
      rent: rent._id,
      property: rent.property,
      tenant: rent.tenant,
      owner: rent.owner,
      amount: rent.amount,
      razorpayOrderId: order.id,
      status: "created",
    });

    return res.status(200).json({
      success: true,
      message: "Order created successfully",
      order,
      payment,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================
// VERIFY PAYMENT
// ==========================

exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(
        `${razorpay_order_id}|${razorpay_payment_id}`
      )
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed",
      });
    }

    const payment = await Payment.findOne({
      razorpayOrderId: razorpay_order_id,
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment record not found",
      });
    }

    payment.razorpayPaymentId = razorpay_payment_id;
    payment.razorpaySignature = razorpay_signature;
    payment.status = "success";
    payment.paidAt = new Date();

    await payment.save();

    await Rent.findByIdAndUpdate(payment.rent, {
      status: "paid",
      payment: payment._id,
    });

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ==========================
// GET PAYMENT HISTORY
// ==========================

// exports.getPaymentHistory = async (req, res) => {
//   try {
//     const payments = await Payment.find({tenant: req.user.userId})
//       .populate("tenant", "name email")
//       .populate("owner", "name email")
//       .populate("property", "title address")
//       .populate("rent");

//     return res.status(200).json({
//       success: true,
//       count: payments.length,
//       payments,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

exports.getPaymentHistory = async (req, res) => {

  try {

    const payments =
      await Payment.find({

        tenant:req.user.userId,
      })

      .populate(
        "property",
        "title address"
      )

      .populate("rent")

      .sort({
        createdAt:-1
      });

    return res.status(200).json({

      success:true,

      count:payments.length,

      payments,
    });

  } catch (error) {

    return res.status(500).json({

      success:false,

      message:error.message,
    });
  }
};

import { useNavigate } from "react-router-dom";

import loadRazorpay from "../utils/loadRazorpay";

import {
  createOrder,
  verifyPayment,
} from "../api/payment/paymentApi";

const useRazorpay = () => {

  const navigate = useNavigate();

  const initiatePayment = async ({
    rent,
    tenant,
    refresh,
  }) => {

    try {

      // ======================
      // LOAD SDK
      // ======================

      const isLoaded =
        await loadRazorpay();

      if (!isLoaded) {

        alert(
          "Failed to load Razorpay SDK"
        );

        return;
      }

      // ======================
      // CREATE ORDER
      // ======================

      console.log("CREATING ORDER...");

      const orderResponse =
        await createOrder(rent._id);

      const {
        order,
        key,
      } = orderResponse;

      console.log(
  "ORDER RESPONSE:",
  orderResponse
);

      // ======================
      // RAZORPAY OPTIONS
      // ======================

      const options = {

        key,

        amount: order.amount,

        currency: order.currency,

        name:
          "Rental Management System",

        description:
          "Monthly Rent Payment",

        order_id: order.id,

        handler: async function (
          response
        ) {

          try {

            // ======================
            // VERIFY PAYMENT
            // ======================

            await verifyPayment({

              razorpay_order_id:
                response.razorpay_order_id,

              razorpay_payment_id:
                response.razorpay_payment_id,

              razorpay_signature:
                response.razorpay_signature,

              rentId: rent._id,
            });

            // ======================
            // REFRESH UI
            // ======================

            if (refresh) {

              refresh();
            }

            // ======================
            // SUCCESS PAGE
            // ======================

            navigate(
              "/tenant/payment-success"
            );

          } catch (error) {

            console.log("PAYMENT ERROR:", error);

console.log(
  "ERROR RESPONSE:",
  error.response
);

            console.log(error);

            alert(
              "Payment Verification Failed"
            );
          }
        },

        prefill: {

          name: tenant?.name,

          email: tenant?.email,
        },

        theme: {

          color: "#000000",
        },
      };

      // ======================
      // OPEN RAZORPAY
      // ======================

      const paymentObject =
        new window.Razorpay(options);

      paymentObject.open();

    } catch (error) {

      console.log(error);

      alert("Payment Failed");
    }
  };

  return {

    initiatePayment,
  };
};

export default useRazorpay;
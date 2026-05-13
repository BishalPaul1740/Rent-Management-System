import { createOrder, verifyPayment } from "../services/paymentService";

import { loadRazorpayScript } from "../utils/paymentHelper";


const usePayment = () => {

  const handlePayment = async ({
    rentId,
    user,
    onSuccess,
  }) => {

    try {

      // ==========================
      // LOAD RAZORPAY SDK
      // ==========================

      const isLoaded = await loadRazorpayScript();

      if (!isLoaded) {
        alert("Razorpay SDK failed to load");
        return;
      }


      // ==========================
      // CREATE ORDER
      // ==========================

      const data = await createOrder(rentId);

      const { order } = data;


      // ==========================
      // RAZORPAY OPTIONS
      // ==========================

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,

        amount: order.amount,

        currency: order.currency,

        name: "Rental Management System",

        description: "Rent Payment",

        order_id: order.id,

        handler: async function (response) {

          try {

            const verifyData = await verifyPayment(response);

            if (verifyData.success) {

              alert("Payment Successful");

              if (onSuccess) {
                onSuccess();
              }

            } else {

              alert("Payment Verification Failed");
            }

          } catch (error) {

            console.log(error);

            alert("Verification Error");
          }
        },

        prefill: {
          name: user?.name || "",
          email: user?.email || "",
        },

        theme: {
          color: "#3399cc",
        },
      };


      // ==========================
      // OPEN CHECKOUT
      // ==========================

      const paymentObject = new window.Razorpay(options);

      paymentObject.open();

    } catch (error) {

      console.log(error);

      alert("Payment Failed");
    }
  };

  return {
    handlePayment,
  };
};

export default usePayment;
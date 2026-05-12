import axiosInstance from "../axios";

// ===========================
// CREATE ORDER
// ===========================

// export const createOrder = async (rentId) => {

//   const response = await axiosInstance.post(
//     `/payment/create-order/${rentId}`
//   );

//   return response.data;
// };

export const createOrder = async (rentId) => {

  const response =
    await axiosInstance.post("/payment/create-order", { rentId });

  return response.data;
};

// ===========================
// VERIFY PAYMENT
// ===========================

export const verifyPayment = async (data) => {

  const response = await axiosInstance.post(
    "/payment/verify",
    data
  );

  return response.data;
};

// payment history


export const getPaymentHistory =
async () => {

  const response =
    await axiosInstance.get(
      "/payment/history"
    );

  return response.data;
};
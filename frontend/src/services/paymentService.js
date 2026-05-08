import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
});


// ==========================
// CREATE ORDER
// ==========================

export const createOrder = async (rentId) => {
  const response = await API.post(
    `/api/payments/create-order/${rentId}`
  );

  return response.data;
};


// ==========================
// VERIFY PAYMENT
// ==========================

export const verifyPayment = async (paymentData) => {
  const response = await API.post(
    "/api/payments/verify",
    paymentData
  );

  return response.data;
};
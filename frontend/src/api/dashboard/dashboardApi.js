import axiosInstance from "../axios";

export const getOwnerDashboard = async () => {

  const response = await axiosInstance.get(
    "/dashboard/owner"
  );

  return response.data;
};
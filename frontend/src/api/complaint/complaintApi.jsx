import axiosInstance from "../axios";

export const getOwnerComplaints = async()=>{

  const response = await axiosInstance.get(
    "/complaint/owner"
  );

  return response.data;
};
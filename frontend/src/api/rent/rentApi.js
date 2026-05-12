import axiosInstance from "../axios";

export const getTenantRents = async()=>{

  const response = await axiosInstance.get(
    "/rent/tenant"
  );

  return response.data;
};
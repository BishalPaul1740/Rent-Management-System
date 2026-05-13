import axiosInstance from "../axios";

export const getTenantProperty = async()=>{

  const response = await axiosInstance.get(
    "/property/tenant-property"
  );

  return response.data;
};
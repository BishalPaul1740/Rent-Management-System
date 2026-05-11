import axiosInstance from "../axios";

export const getOwnerProperties = async () => {

  const response = await axiosInstance.get(
    "/property/owner-properties"
  );

  return response.data;
};

export const createProperty = async (data) => {

  const response = await axiosInstance.post(
    "/property/create-property",
    data
  );

  return response.data;
};

export const addTenant = async (propertyId, data) => {

  const response = await axiosInstance.post(
    `/property/${propertyId}/add-tenant`,
    data
  );

  return response.data;
};

export const getPropertyById = async (id) => {

  const response = await axiosInstance.get(
    `/property/${id}`
  );

  return response.data;
};
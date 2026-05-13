import axiosInstance from "../axios";


// ==========================
// CREATE COMPLAINT
// ==========================

export const createComplaint =
async (data) => {

  const response =
    await axiosInstance.post(

      "/complaints/create",

      data
    );

  return response.data;
};


// ==========================
// OWNER COMPLAINTS
// ==========================

export const getOwnerComplaints =
async () => {

  const response =
    await axiosInstance.get(
      "/complaints/owner"
    );

  return response.data;
};


// ==========================
// TENANT COMPLAINTS
// ==========================

export const getTenantComplaints =
async () => {

  const response =
    await axiosInstance.get(
      "/complaints/tenant"
    );

  return response.data;
};


// ==========================
// UPDATE STATUS
// ==========================

export const updateComplaintStatus =
async (id, status) => {

  const response =
    await axiosInstance.patch(

      `/complaints/${id}`,

      { status }
    );

  return response.data;
};
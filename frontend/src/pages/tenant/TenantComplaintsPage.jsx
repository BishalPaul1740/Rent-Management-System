import {
  useEffect,
  useState,
} from "react";

import TenantLayout
from "../../layouts/TenantLayout";

import ComplaintFormModal
from "../../components/tenant/ComplaintFormModal";

import TenantComplaintList
from "../../components/tenant/TenantComplaintList";

import {
  getTenantComplaints,
  updateComplaintStatus,
} from "../../api/complaint/complaintApi";

import {
  getTenantProperty,
} from "../../api/tenant/tenantApi";


const TenantComplaintsPage = () => {

  const [complaints,
    setComplaints] =
      useState([]);

  const [property,
    setProperty] =
      useState(null);

  const [loading,
    setLoading] =
      useState(true);

  const [openModal,
    setOpenModal] =
      useState(false);


  // ==========================
  // FETCH DATA
  // ==========================

  const fetchData =
    async () => {

      try {

        const propertyResponse =
          await getTenantProperty();

        setProperty(
          propertyResponse.property
        );

        const complaintResponse =
          await getTenantComplaints();

        setComplaints(
          complaintResponse.complaints
        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);
      }
    };

  const handleStatusChange = async (complaintId, nextStatus) => {
    try {
      await updateComplaintStatus(complaintId, nextStatus);
      await fetchData();
    } catch (error) {
      console.log(error);
      alert(error?.response?.data?.message || "Failed to update complaint status");
    }
  };


  useEffect(() => {

    fetchData();

  }, []);


  // ==========================
  // LOADING
  // ==========================

  if (loading) {

    return (

      <TenantLayout>

        <div
          className="
            text-2xl
            text-center
          "
        >

          Loading Complaints...

        </div>

      </TenantLayout>
    );
  }


  return (

    <TenantLayout>

      <div
        className="
          max-w-6xl
          mx-auto
          space-y-8
        "
      >

        {/* HEADER */}

        <div
          className="
            flex
            justify-between
            items-center
            flex-wrap
            gap-4
          "
        >

          <h1
            className="
              text-4xl
              font-bold
            "
          >

            My Complaints

          </h1>

          <button
            onClick={() =>
              setOpenModal(true)
            }
            className="
              bg-black
              text-white
              px-6
              py-3
              rounded-xl
              font-semibold
            "
          >

            Create Complaint

          </button>

        </div>


        {/* COMPLAINT LIST */}

        <TenantComplaintList
          complaints={complaints}
          onStatusChange={handleStatusChange}
        />


        {/* MODAL */}

        {
          openModal && property && (

            <ComplaintFormModal

              propertyId={
                property._id
              }

              closeModal={() =>
                setOpenModal(false)
              }

              refresh={fetchData}
            />

          )
        }

      </div>

    </TenantLayout>
  );
};

export default
TenantComplaintsPage;
import { useEffect, useState } from "react";

import OwnerLayout from "../../layouts/OwnerLayout";

import ComplaintList
from "../../components/complaint/ComplaintList";

import { getOwnerComplaints, updateComplaintStatus }
from "../../api/complaint/complaintApi";

const OwnerComplaintsPage = ()=>{

  const [complaints,setComplaints] = useState([]);

  const [loading,setLoading] = useState(true);

  const fetchComplaints = async()=>{

    try {

      const response = await getOwnerComplaints();

      setComplaints(response.complaints);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  const handleStatusChange = async (complaintId, nextStatus) => {
    try {
      await updateComplaintStatus(complaintId, nextStatus);
      await fetchComplaints();
    } catch (error) {
      console.log(error);
      alert(error?.response?.data?.message || "Failed to update complaint status");
    }
  };

  useEffect(()=>{

    fetchComplaints();

  },[]);

  if(loading){

    return (

      <OwnerLayout>

        <div className="text-2xl text-center">

          Loading Complaints...

        </div>

      </OwnerLayout>
    );
  }

  return (

    <OwnerLayout>

      <div className="max-w-7xl mx-auto">

        {/* PAGE TITLE */}

        <div className="mb-10">

          <h1 className="text-4xl font-bold mb-3">

            Complaints Management

          </h1>

          <p className="text-gray-500 text-lg">

            View complaints across all properties.

          </p>

        </div>

        {/* COMPLAINT LIST */}

        <ComplaintList
          complaints={complaints}
          onStatusChange={handleStatusChange}
        />

      </div>

    </OwnerLayout>
  );
};

export default OwnerComplaintsPage;
import TenantComplaintCard
from "./TenantComplaintCard";

const TenantComplaintList = ({
  complaints,
  onStatusChange,
}) => {

  if (!complaints?.length) {

    return (

      <div
        className="
          bg-white
          p-10
          rounded-2xl
          shadow-md
          text-center
        "
      >

        <h2
          className="
            text-2xl
            font-semibold
          "
        >
          No Complaints
        </h2>

      </div>
    );
  }

  return (

    <div className="space-y-6">

      {
        complaints.map((complaint)=>(

          <TenantComplaintCard
            key={complaint._id}
            complaint={complaint}
            onStatusChange={onStatusChange}
          />

        ))
      }

    </div>
  );
};

export default
TenantComplaintList;
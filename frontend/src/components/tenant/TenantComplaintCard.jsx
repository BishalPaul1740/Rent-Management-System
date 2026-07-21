const TenantComplaintCard = ({
  complaint,
  onStatusChange,
}) => {
  const getStatusLabel = (status) => {
    if (status === "in-progress") return "In Progress";
    if (status === "resolved") return "Completed";
    if (status === "closed") return "Closed";
    return "Open";
  };

  const getStatusClasses = (status) => {
    if (status === "open") return "bg-red-100 text-red-700";
    if (status === "in-progress") return "bg-yellow-100 text-yellow-700";
    if (status === "resolved" || status === "closed") return "bg-green-100 text-green-700";
    return "bg-yellow-100 text-yellow-700";
  };

  return (

    <div
      className="
        bg-white
        p-6
        rounded-2xl
        shadow-md
      "
    >

      <div
        className="
          flex
          justify-between
          mb-4
        "
      >

        <h2
          className="
            text-2xl
            font-bold
          "
        >
          Complaint
        </h2>

        <span
          className={`px-4 py-1 rounded-full font-semibold ${getStatusClasses(complaint.status)}`}
        >
          {getStatusLabel(complaint.status)}
        </span>

      </div>

      <p className="text-gray-700">

        {complaint.description}

      </p>

      {complaint.status === "in-progress" && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => onStatusChange?.(complaint._id, "resolved")}
            className="bg-black text-white px-4 py-2 rounded-xl font-semibold"
          >
            Mark as Completed
          </button>
        </div>
      )}

    </div>
  );
};

export default
TenantComplaintCard;
const ComplaintCard = ({ complaint, onStatusChange }) => {
  const getStatusLabel = (status) => {
    if (status === "in-progress") return "In Progress";
    if (status === "resolved") return "Completed";
    if (status === "closed") return "Closed";
    return "Open";
  };

  const getStatusClasses = (status) => {
    if (status === "open") return "bg-red-100 text-red-600";
    if (status === "in-progress") return "bg-yellow-100 text-yellow-700";
    if (status === "resolved" || status === "closed") return "bg-green-100 text-green-700";
    return "bg-yellow-100 text-yellow-700";
  };

  return (

    <div className="bg-white rounded-2xl shadow-md p-6">

      {/* TOP SECTION */}

      <div className="flex justify-between items-start mb-6">

        <div>

          <h2 className="text-2xl font-bold">

            {complaint.title}

          </h2>

          <p className="text-gray-500 mt-1">

            {complaint.property?.title}

          </p>

        </div>

        <div
          className={`px-4 py-2 rounded-full text-sm font-semibold capitalize ${getStatusClasses(complaint.status)}`}
        >
          {getStatusLabel(complaint.status)}
        </div>

      </div>

      {/* DESCRIPTION */}

      <div className="mb-6">

        <p className="text-gray-700 leading-relaxed">

          {complaint.description}

        </p>

      </div>

      {/* TENANT INFO */}

      <div className="border-t pt-5">

        <h3 className="font-bold text-lg mb-3">

          Tenant Information

        </h3>

        <div className="space-y-2">

          <p>

            <span className="font-semibold">
              Name:
            </span>

            <span className="ml-2">
              {complaint.tenant?.name}
            </span>

          </p>

          <p>

            <span className="font-semibold">
              Email:
            </span>

            <span className="ml-2">
              {complaint.tenant?.email}
            </span>

          </p>

        </div>

      </div>

      {complaint.status === "open" && (
        <div className="mt-5">
          <button
            type="button"
            onClick={() => onStatusChange?.(complaint._id, "in-progress")}
            className="bg-black text-white px-4 py-2 rounded-xl font-semibold"
          >
            Mark as In Progress
          </button>
        </div>
      )}

    </div>
  );
};

export default ComplaintCard;
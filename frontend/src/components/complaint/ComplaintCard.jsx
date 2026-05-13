const ComplaintCard = ({ complaint }) => {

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
          className={`
            px-4 py-2 rounded-full text-sm font-semibold capitalize

            ${
              complaint.status === "open"
                ? "bg-red-100 text-red-600"
                : complaint.status === "resolved"
                ? "bg-green-100 text-green-600"
                : "bg-yellow-100 text-yellow-600"
            }
          `}
        >

          {complaint.status}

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

      {/* PRIORITY */}

      <div className="mt-5">

        <span
          className={`
            inline-block px-4 py-2 rounded-full text-sm font-semibold capitalize

            ${
              complaint.priority === "high"
                ? "bg-red-500 text-white"
                : complaint.priority === "medium"
                ? "bg-yellow-400 text-black"
                : "bg-green-500 text-white"
            }
          `}
        >

          {complaint.priority} Priority

        </span>

      </div>

    </div>
  );
};

export default ComplaintCard;
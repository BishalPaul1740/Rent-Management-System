const TenantComplaintCard = ({
  complaint,
}) => {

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
          className={`
            px-4 py-1
            rounded-full
            font-semibold

            ${
              complaint.status ===
              "resolved"

              ?

              "bg-green-100 text-green-700"

              :

              "bg-yellow-100 text-yellow-700"
            }
          `}
        >

          {complaint.status}

        </span>

      </div>

      <p className="text-gray-700">

        {complaint.description}

      </p>

    </div>
  );
};

export default
TenantComplaintCard;
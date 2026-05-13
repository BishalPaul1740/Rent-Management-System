const PropertyStatusCard = ({ property }) => {

  return (

    <div
      className={`
        rounded-2xl shadow-md p-6
        ${property.rent.status === "paid"
          ? "bg-green-100"
          : "bg-red-100"}
      `}
    >

      <h2 className="text-2xl font-bold mb-4">

        {property.property.title}

      </h2>

      <div className="space-y-2">

        <p>
          Tenant:
          <span className="font-semibold ml-2">
            {property.tenant.name}
          </span>
        </p>

        <p>
          Rent:
          <span className="font-semibold ml-2">
            ₹ {property.rent.amount}
          </span>
        </p>

        <p>
          Status:
          <span className={`
            ml-2 font-bold capitalize
            ${property.rent.status === "paid"
              ? "text-green-700"
              : "text-red-700"}
          `}>
            {property.rent.status}
          </span>
        </p>

      </div>

    </div>
  );
};

export default PropertyStatusCard;
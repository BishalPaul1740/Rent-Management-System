const TenantPropertyInfo = ({ property }) => {

  return (

    <div className="bg-white rounded-2xl shadow-md p-8">

      <h2 className="text-3xl font-bold mb-8">

        Property Information

      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div>

          <p className="text-gray-500">
            Property Title
          </p>

          <h3 className="text-xl font-semibold">
            {property.title}
          </h3>

        </div>

        <div>

          <p className="text-gray-500">
            Rent Amount
          </p>

          <h3 className="text-xl font-semibold">
            ₹ {property.rentAmount}
          </h3>

        </div>

        <div>

          <p className="text-gray-500">
            Address
          </p>

          <h3 className="text-xl font-semibold">
            {property.address}
          </h3>

        </div>

        <div>

          <p className="text-gray-500">
            City
          </p>

          <h3 className="text-xl font-semibold">
            {property.city}
          </h3>

        </div>

        <div>

          <p className="text-gray-500">
            State
          </p>

          <h3 className="text-xl font-semibold">
            {property.state}
          </h3>

        </div>

        <div>

          <p className="text-gray-500">
            Occupancy Status
          </p>

          <h3
            className={`
              text-xl font-bold

              ${
                property.isOccupied
                  ? "text-green-600"
                  : "text-red-500"
              }
            `}
          >

            {
              property.isOccupied
                ? "Occupied"
                : "Vacant"
            }

          </h3>

        </div>

      </div>

    </div>
  );
};

export default TenantPropertyInfo;
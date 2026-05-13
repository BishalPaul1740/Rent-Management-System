const PropertyDetails = ({ property }) => {

  return (

    <div className="space-y-8">

      {/* PROPERTY DETAILS */}

      <div className="bg-white rounded-2xl shadow-md p-8">

        <h2 className="text-3xl font-bold mb-6">
          Property Information
        </h2>

        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <p className="text-gray-500">
              Property Title
            </p>

            <h3 className="font-semibold text-xl">
              {property.title}
            </h3>
          </div>

          <div>
            <p className="text-gray-500">
              Rent Amount
            </p>

            <h3 className="font-semibold text-xl">
              ₹ {property.rentAmount}
            </h3>
          </div>

          <div>
            <p className="text-gray-500">
              Address
            </p>

            <h3 className="font-semibold text-xl">
              {property.address}
            </h3>
          </div>

          <div>
            <p className="text-gray-500">
              City
            </p>

            <h3 className="font-semibold text-xl">
              {property.city}
            </h3>
          </div>

          <div>
            <p className="text-gray-500">
              State
            </p>

            <h3 className="font-semibold text-xl">
              {property.state}
            </h3>
          </div>

          <div>
            <p className="text-gray-500">
              Occupancy Status
            </p>

            <h3 className={`
              font-bold text-xl
              ${property.isOccupied
                ? "text-green-600"
                : "text-red-500"}
            `}>
              {
                property.isOccupied
                ? "Occupied"
                : "Vacant"
              }
            </h3>
          </div>

        </div>

      </div>

      {/* TENANT DETAILS */}

      {
        property.tenant && (

          <div className="bg-white rounded-2xl shadow-md p-8">

            <h2 className="text-3xl font-bold mb-6">
              Tenant Information
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <p className="text-gray-500">
                  Tenant Name
                </p>

                <h3 className="font-semibold text-xl">
                  {property.tenant.name}
                </h3>
              </div>

              <div>
                <p className="text-gray-500">
                  Tenant Email
                </p>

                <h3 className="font-semibold text-xl">
                  {property.tenant.email}
                </h3>
              </div>

              <div>
                <p className="text-gray-500">
                  Tenant Phone
                </p>

                <h3 className="font-semibold text-xl">
                  {property.tenant.phone || "N/A"}
                </h3>
              </div>

            </div>

          </div>

        )
      }

    </div>
  );
};

export default PropertyDetails;
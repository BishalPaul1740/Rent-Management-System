const TenantOwnerInfo = ({ owner }) => {

  return (

    <div className="bg-white rounded-2xl shadow-md p-8">

      <h2 className="text-3xl font-bold mb-8">

        Owner Information

      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div>

          <p className="text-gray-500">
            Owner Name
          </p>

          <h3 className="text-xl font-semibold">
            {owner?.name}
          </h3>

        </div>

        <div>

          <p className="text-gray-500">
            Owner Email
          </p>

          <h3 className="text-xl font-semibold">
            {owner?.email}
          </h3>

        </div>

        <div>

          <p className="text-gray-500">
            Owner Phone
          </p>

          <h3 className="text-xl font-semibold">
            {owner?.phone || "N/A"}
          </h3>

        </div>

      </div>

    </div>
  );
};

export default TenantOwnerInfo;
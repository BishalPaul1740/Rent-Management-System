import { useNavigate } from "react-router-dom";

const OwnerActions = () => {

  const navigate = useNavigate();

  return (

    <div className="grid md:grid-cols-2 gap-6 mt-10">

      <button
        onClick={() => navigate("/owner/complaints")}
        className="bg-white shadow-lg rounded-2xl p-8 text-left hover:scale-105 transition-all"
      >

        <h2 className="text-2xl font-bold mb-2">
          Handle Complaints
        </h2>

        <p className="text-gray-600">
          View and manage tenant complaints.
        </p>

      </button>

      <button
        onClick={() => navigate("/owner/properties")}
        className="bg-white shadow-lg rounded-2xl p-8 text-left hover:scale-105 transition-all"
      >

        <h2 className="text-2xl font-bold mb-2">
          View Properties
        </h2>

        <p className="text-gray-600">
          Manage properties and tenants.
        </p>

      </button>

    </div>
  );
};

export default OwnerActions;
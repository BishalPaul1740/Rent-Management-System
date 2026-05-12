import { useNavigate } from "react-router-dom";

const TenantActions = ()=>{

  const navigate = useNavigate();

  return (

    <div className="grid md:grid-cols-2 gap-6 mt-10">

      {/* <button
        onClick={() =>
          navigate("/tenant/payments")
        }
        className="bg-white rounded-2xl shadow-md p-8 text-left"
      >

        <h2 className="text-2xl font-bold mb-3">

          Payment History

        </h2>

        <p className="text-gray-500">

          View all previous payments.

        </p>

      </button> */}
      <button
  onClick={() =>
    navigate("/tenant/payments")
  }
  className="
    bg-black
    text-white
    px-6
    py-4
    rounded-xl
    font-semibold
  "
>

  Payment History

</button>

      <button
        onClick={() =>
          navigate("/tenant/complaints")
        }
        className="bg-white rounded-2xl shadow-md p-8 text-left"
      >

        <h2 className="text-2xl font-bold mb-3">

          Complaints

        </h2>

        <p className="text-gray-500">

          Create and track complaints.

        </p>

      </button>

    </div>
  );
};

export default TenantActions;
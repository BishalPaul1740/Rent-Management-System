import { useNavigate } from "react-router-dom";

import TenantRentStatus from "./TenantRentStatus";

import PayRentButton from "../../components/tenant/PayRentButton";

const TenantPropertyCard = ({
  property,
  currentRent,
}) => {

  const navigate = useNavigate();

  return (

    <div className="bg-white rounded-2xl shadow-md p-8 mt-8">

      <h2 className="text-3xl font-bold mb-6">

        Current Property

      </h2>

      <div className="space-y-3">

        <div>

          <p className="text-gray-500">
            Property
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

        {
          currentRent && (

            <div>

              <p className="text-gray-500">
                Due Date
              </p>

              <h3 className="text-xl font-semibold">

                {
                  new Date(
                    currentRent.dueDate
                  ).toDateString()
                }

              </h3>

            </div>

          )
        }

      </div>

      <TenantRentStatus rent={currentRent} />

      <div className="flex gap-4 mt-8 flex-wrap">

        <button
          onClick={() =>
            navigate("/tenant/property")
          }
          className="bg-black text-white px-5 py-3 rounded-xl"
        >

          View Property

        </button>

        <PayRentButton rent={currentRent} />

      </div>

    </div>
  );
};

export default TenantPropertyCard;
import { useNavigate } from "react-router-dom";

const PropertyCard = ({ property, onAddTenant }) => {

  const navigate = useNavigate();

  return (

    <div
      className={`
        rounded-2xl p-6 shadow-lg
        ${property.isOccupied
          ? "bg-green-100"
          : "bg-white"}
      `}
    >

      <h2 className="text-2xl font-bold mb-3">
        {property.title}
      </h2>

      {
        property.isOccupied ? (

          <div className="mb-4">

            <p className="text-gray-700">
              Tenant:
            </p>

            <h3 className="font-semibold">
              {property?.tenant?.name}
            </h3>

          </div>

        ) : (

          <p className="text-red-500 font-semibold mb-4">
            Vacant Property
          </p>

        )
      }

      <div className="flex gap-3 flex-wrap">

        {
          !property.isOccupied && (

            <button
              onClick={() => onAddTenant(property)}
              className="bg-black text-white px-4 py-2 rounded-lg"
            >
              Add Tenant
            </button>

          )
        }

        <button
          onClick={() =>
            navigate(`/owner/property/${property._id}`)
          }
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          View In Detail
        </button>

      </div>

    </div>
  );
};

export default PropertyCard;
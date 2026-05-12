import PayRentButton from "./PayRentButton";

const TenantCurrentRent = ({ rent }) => {

  if (!rent) {

    return null;
  }

  return (

    <div className="bg-white rounded-2xl shadow-md p-8">

      <div className="flex justify-between items-center mb-8">

        <h2 className="text-3xl font-bold">

          Current Rent

        </h2>

        <PayRentButton rent={rent} />

      </div>

      <div className="grid md:grid-cols-2 gap-6">

        <div>

          <p className="text-gray-500">
            Rent Amount
          </p>

          <h3 className="text-xl font-semibold">
            ₹ {rent.amount}
          </h3>

        </div>

        <div>

          <p className="text-gray-500">
            Due Date
          </p>

          <h3 className="text-xl font-semibold">

            {
              new Date(
                rent.dueDate
              ).toDateString()
            }

          </h3>

        </div>

        <div>

          <p className="text-gray-500">
            Payment Status
          </p>

          <h3
            className={`
              text-xl font-bold capitalize

              ${
                rent.status === "paid"
                  ? "text-green-600"
                  : "text-red-500"
              }
            `}
          >

            {rent.status}

          </h3>

        </div>

      </div>

    </div>
  );
};

export default TenantCurrentRent;
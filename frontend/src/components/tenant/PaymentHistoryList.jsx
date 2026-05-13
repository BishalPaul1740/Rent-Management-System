import PaymentHistoryCard
from "./PaymentHistoryCard";

const PaymentHistoryList = ({
  payments,
}) => {

  if (!payments?.length) {

    return (

      <div
        className="
          bg-white
          rounded-2xl
          p-10
          text-center
          shadow-md
        "
      >

        <h2
          className="
            text-2xl
            font-semibold
          "
        >
          No Payments Found
        </h2>

      </div>
    );
  }

  return (

    <div className="space-y-6">

      {
        payments.map((payment) => (

          <PaymentHistoryCard
            key={payment._id}
            payment={payment}
          />

        ))
      }

    </div>
  );
};

export default PaymentHistoryList;
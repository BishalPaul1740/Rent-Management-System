const PaymentHistoryCard = ({
  payment,
}) => {

  return (

    <div
      className="
        bg-white
        rounded-2xl
        shadow-md
        p-6
      "
    >

      <div
        className="
          flex
          justify-between
          items-center
          mb-4
        "
      >

        <h2
          className="
            text-2xl
            font-bold
          "
        >
          {payment.property?.title}
        </h2>

        <span
          className="
            bg-green-100
            text-green-700
            px-4
            py-1
            rounded-full
            font-semibold
          "
        >
          Paid
        </span>

      </div>

      <div className="space-y-2">

        <p>

          <span className="font-semibold">
            Amount:
          </span>

          ₹ {payment.amount}

        </p>

        <p>

          <span className="font-semibold">
            Payment ID:
          </span>

          {payment.razorpayPaymentId}
        </p>

        <p>

          <span className="font-semibold">
            Paid At:
          </span>

          {
            new Date(
              payment.paidAt
            ).toLocaleDateString()
          }
        </p>

      </div>

    </div>
  );
};

export default PaymentHistoryCard;
import useRazorpay
from "../../hooks/useRazorpay";

import { useAuth }
from "../../context/AuthContext";

const PayRentButton = ({
  rent,
  refresh,
}) => {

  const { user } = useAuth();

  const { initiatePayment } =
    useRazorpay();

  if (rent?.status === "paid") {

    return null;
  }

  const handlePayment = async () => {

    await initiatePayment({

      rent,
      tenant:user,
      refresh,
    });
  };

  return (

    <button
      onClick={handlePayment}
      className="
        bg-green-600
        hover:bg-green-700
        text-white
        px-6
        py-3
        rounded-xl
        font-semibold
        transition-all
      "
    >

      Pay Rent

    </button>
  );
};

export default PayRentButton;
// import { Link } from "react-router-dom";

// import TenantLayout
// from "../../layouts/TenantLayout";

// const PaymentSuccessPage = () => {

//   return (

//     <TenantLayout>

//       <div className="
//         max-w-2xl
//         mx-auto
//         bg-white
//         rounded-2xl
//         shadow-md
//         p-12
//         text-center
//       ">

//         <h1 className="
//           text-5xl
//           font-bold
//           text-green-600
//           mb-6
//         ">

//           Payment Successful

//         </h1>

//         <p className="
//           text-xl
//           text-gray-600
//           mb-10
//         ">

//           Your rent payment has been completed successfully.

//         </p>

//         <Link
//           to="/tenant/home"
//           className="
//             bg-black
//             text-white
//             px-8
//             py-4
//             rounded-xl
//           "
//         >

//           Back To Home

//         </Link>

//       </div>

//     </TenantLayout>
//   );
// };

// export default PaymentSuccessPage;


import { CheckCircle } from "lucide-react";

import { useNavigate } from "react-router-dom";

import TenantLayout
from "../../layouts/TenantLayout";

const TenantPaymentSuccessPage = () => {

  const navigate = useNavigate();

  return (

    <TenantLayout>

      <div
        className="
          min-h-[70vh]
          flex
          items-center
          justify-center
        "
      >

        <div
          className="
            bg-white
            shadow-xl
            rounded-3xl
            p-12
            text-center
            max-w-xl
            w-full
          "
        >

          <CheckCircle
            className="
              mx-auto
              text-green-500
              mb-6
            "
            size={90}
          />

          <h1
            className="
              text-4xl
              font-bold
              mb-4
            "
          >
            Payment Successful
          </h1>

          <p
            className="
              text-gray-600
              text-lg
              mb-8
            "
          >
            Your rent payment has been
            successfully processed.
          </p>

          <button
            onClick={() =>
              navigate("/tenant/home")
            }
            className="
              bg-black
              text-white
              px-8
              py-4
              rounded-xl
              font-semibold
              hover:bg-gray-800
              transition-all
            "
          >
            Back To Home
          </button>

        </div>

      </div>

    </TenantLayout>
  );
};

export default TenantPaymentSuccessPage;
// import {
//   useEffect,
//   useState,
// } from "react";

// import TenantLayout
// from "../../layouts/TenantLayout";

// import PaymentHistoryList
// from "../../components/tenant/PaymentHistoryList";

// import {
//   getPaymentHistory
// }
// from "../../api/payment/paymentApi";

// const TenantPaymentHistoryPage = () => {

//   const [payments, setPayments] =
//     useState([]);

//   const [loading, setLoading] =
//     useState(true);

//   const fetchPayments =
//     async () => {

//       try {

//         const response =
//           await getPaymentHistory();

//         setPayments(
//           response.payments
//         );

//       } catch (error) {

//         console.log(error);

//       } finally {

//         setLoading(false);
//       }
//     };

//   useEffect(() => {

//     fetchPayments();

//   }, []);

//   if (loading) {

//     return (

//       <TenantLayout>

//         <div className="text-2xl text-center">

//           Loading Payments...

//         </div>

//       </TenantLayout>
//     );
//   }

//   return (

//     <TenantLayout>

//       <div
//         className="
//           max-w-6xl
//           mx-auto
//           space-y-8
//         "
//       >

//         <h1
//           className="
//             text-4xl
//             font-bold
//           "
//         >
//           Payment History
//         </h1>

//         <PaymentHistoryList
//           payments={payments}
//         />

//       </div>

//     </TenantLayout>
//   );
// };

// export default
// TenantPaymentHistoryPage;

import {
  useEffect,
  useState,
} from "react";

import TenantLayout
from "../../layouts/TenantLayout";

import PaymentHistoryList
from "../../components/tenant/PaymentHistoryList";

import {
  getPaymentHistory
}
from "../../api/payment/paymentApi";

const TenantPaymentHistoryPage = () => {

  const [payments, setPayments] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const fetchPayments =
    async () => {

      try {

        const response =
          await getPaymentHistory();

        setPayments(
          response.payments
        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);
      }
    };

  useEffect(() => {

    fetchPayments();

  }, []);

  if (loading) {

    return (

      <TenantLayout>

        <div className="text-2xl text-center">

          Loading Payments...

        </div>

      </TenantLayout>
    );
  }

  return (

    <TenantLayout>

      <div
        className="
          max-w-6xl
          mx-auto
          space-y-8
        "
      >

        <h1
          className="
            text-4xl
            font-bold
          "
        >
          Payment History
        </h1>

        <PaymentHistoryList
          payments={payments}
        />

      </div>

    </TenantLayout>
  );
};

export default
TenantPaymentHistoryPage;
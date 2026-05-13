const RevenueSummary = ({ analytics }) => {

  return (

    <div className="bg-white rounded-2xl shadow-md p-8 mt-8">

      <h2 className="text-3xl font-bold mb-6">
        Revenue Summary
      </h2>

      <div className="space-y-4">

        <div className="flex justify-between">

          <p className="text-lg">
            Received Revenue
          </p>

          <h3 className="font-bold text-green-600">
            ₹ {analytics.totalReceived}
          </h3>

        </div>

        <div className="flex justify-between">

          <p className="text-lg">
            Pending Revenue
          </p>

          <h3 className="font-bold text-red-500">
            ₹ {analytics.totalPending}
          </h3>

        </div>

      </div>

    </div>
  );
};

export default RevenueSummary;
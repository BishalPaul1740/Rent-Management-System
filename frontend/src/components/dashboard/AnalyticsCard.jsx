const AnalyticsCards = ({ analytics }) => {

  const cards = [

    {
      title:"Total Properties",
      value:analytics.totalProperties,
    },

    {
      title:"Total Received",
      value:`₹ ${analytics.totalReceived}`,
    },

    {
      title:"Total Pending",
      value:`₹ ${analytics.totalPending}`,
    },

    {
      title:"Current Month",
      value:`${analytics.currentMonth}/${analytics.currentYear}`,
    },
  ];

  return (

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

      {
        cards.map((card,index)=>(

          <div
            key={index}
            className="bg-white rounded-2xl shadow-md p-6"
          >

            <p className="text-gray-500 mb-2">
              {card.title}
            </p>

            <h2 className="text-3xl font-bold">
              {card.value}
            </h2>

          </div>

        ))
      }

    </div>
  );
};

export default AnalyticsCards;
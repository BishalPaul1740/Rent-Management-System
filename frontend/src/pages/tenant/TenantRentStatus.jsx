const TenantRentStatus = ({ rent })=>{

  if(!rent){

    return null;
  }

  return (

    <div className="mt-5">

      <div
        className={`
          inline-block px-4 py-2 rounded-full font-semibold

          ${
            rent.status === "paid"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }
        `}
      >

        {rent.status}

      </div>

    </div>
  );
};

export default TenantRentStatus;
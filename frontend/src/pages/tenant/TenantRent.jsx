import { useEffect, useState } from "react";

import axios from "axios";

import PayRentButton from "../../components/rent/PayRentButton";


const TenantRent = () => {

  const [rents, setRents] = useState([]);

  // Dummy logged-in user
  const user = {
    name: "Tenant User",
    email: "tenant@gmail.com",
  };


  // ==========================
  // FETCH RENTS
  // ==========================

  const fetchRents = async () => {

    try {

      const response = await axios.get(
  `${import.meta.env.VITE_BACKEND_URL}/api/rents`
  
);

      setRents(response.data.rents);

    } catch (error) {

      console.log(error);
    }
  };


  useEffect(() => {
    fetchRents();
  }, []);


  return (
    <div>

      <h1>Tenant Rents</h1>

      {
        rents.map((rent) => (

          <div
            key={rent._id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              marginBottom: "10px",
            }}
          >

            <h3>
              Amount: ₹{rent.amount}
            </h3>

            <p>
              Status: {rent.status}
            </p>

            {
              rent.status !== "paid" && (

                <PayRentButton
                  rentId={rent._id}
                  user={user}
                  onSuccess={fetchRents}
                />
              )
            }

          </div>
        ))
      }

    </div>
  );
};

export default TenantRent;
import { useEffect, useState } from "react";

import TenantLayout
from "../../layouts/TenantLayout";

import TenantWelcome
from "../../pages/tenant/TenantWelcome";

import TenantPropertyCard
from "../../pages/tenant/TenantPropertyCard";

import TenantActions
from "../../pages/tenant/TenantActions";

import { getTenantProperty }
from "../../api/tenant/tenantApi";

import { getTenantRents }
from "../../api/rent/rentApi";

const TenantHomePage = ()=>{

  const [property,setProperty] =
    useState(null);

  const [currentRent,setCurrentRent] =
    useState(null);

  const [loading,setLoading] =
    useState(true);

  const fetchTenantData = async()=>{

    try {

      const propertyResponse =
        await getTenantProperty();

      setProperty(
        propertyResponse.property
      );

      const rentResponse =
        await getTenantRents();

      const rents = rentResponse.rents;

      const latestRent = rents[rents.length - 1];

      setCurrentRent(latestRent);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  useEffect(()=>{

    fetchTenantData();

  },[]);

  if(loading){

    return (

      <TenantLayout>

        <div className="text-2xl text-center">

          Loading...

        </div>

      </TenantLayout>
    );
  }

  return (

    <TenantLayout>

      <div className="max-w-6xl mx-auto">

        <TenantWelcome />

        {
          property && (

            <TenantPropertyCard
              property={property}
              currentRent={currentRent}
            />

          )
        }

        <TenantActions />

      </div>

    </TenantLayout>
  );
};

export default TenantHomePage;
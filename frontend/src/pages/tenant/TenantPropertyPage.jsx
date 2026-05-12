import { useEffect, useState } from "react";

import TenantLayout from "../../layouts/TenantLayout";

import TenantPropertyInfo
from "../../components/tenant/TenantPropertyInfo";

import TenantOwnerInfo
from "../../components/tenant/TenantOwnerInfo";

import TenantCurrentRent
from "../../components/tenant/TenantCurrentRent";

import { getTenantProperty }
from "../../api/tenant/tenantApi";

import { getTenantRents }
from "../../api/rent/rentApi";

const TenantPropertyPage = () => {

  const [property, setProperty] =
    useState(null);

  const [currentRent, setCurrentRent] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const fetchData = async () => {

    try {

      const propertyResponse =
        await getTenantProperty();

      setProperty(
        propertyResponse.property
      );

      const rentResponse =
        await getTenantRents();

      const rents =
        rentResponse.rents;

      const latestRent =
  rents.length > 0
    ? rents[rents.length - 1]
    : null;

      setCurrentRent(latestRent);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {

    fetchData();

  }, []);

  if (loading) {

    return (

      <TenantLayout>

        <div className="text-2xl text-center">

          Loading Property...

        </div>

      </TenantLayout>
    );
  }

  return (

    <TenantLayout>

      <div className="max-w-6xl mx-auto space-y-8">

        <h1 className="text-4xl font-bold">

          Property Details

        </h1>

        {
          property && (

            <>
            
              <TenantPropertyInfo
                property={property}
              />

              <TenantOwnerInfo
                owner={property.owner}
              />

            </>

          )
        }

        <TenantCurrentRent
          rent={currentRent}
        />

      </div>

    </TenantLayout>
  );
};

export default TenantPropertyPage;
import { useEffect, useState } from "react";

import OwnerLayout from "../../layouts/OwnerLayout";

import AnalyticsCards
from "../../components/dashboard/AnalyticsCard";

import RevenueSummary
from "../../components/dashboard/RevenueSummary";

import PropertyStatusList
from "../../components/dashboard/PropertyStatusList";

import { getOwnerDashboard }
from "../../api/dashboard/dashboardApi";

const OwnerDashboardPage = ()=>{

  const [dashboardData,setDashboardData] =
    useState(null);

  const fetchDashboard = async()=>{

    try {

      const response = await getOwnerDashboard();

      setDashboardData(response);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(()=>{

    fetchDashboard();

  },[]);

  if(!dashboardData){

    return (
      <OwnerLayout>

        <div className="text-center text-2xl">
          Loading Dashboard...
        </div>

      </OwnerLayout>
    );
  }

  return (

    <OwnerLayout>

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold mb-10">

          Owner Dashboard

        </h1>

        <AnalyticsCards
          analytics={dashboardData.analytics}
        />

        <RevenueSummary
          analytics={dashboardData.analytics}
        />

        <div className="mt-12">

          <h2 className="text-3xl font-bold mb-6">

            Property Payment Status

          </h2>

          <PropertyStatusList
            properties={dashboardData.properties}
          />

        </div>

      </div>

    </OwnerLayout>
  );
};

export default OwnerDashboardPage;
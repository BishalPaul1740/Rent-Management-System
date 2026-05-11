import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import OwnerLayout from "../../layouts/OwnerLayout";

import PropertyDetails
from "../../components/property/PropertyDetails";

import { getPropertyById }
from "../../api/property/propertyApi";

const PropertyDetailsPage = ()=>{

  const { id } = useParams();

  const [property,setProperty] = useState(null);

  const fetchProperty = async()=>{

    try {

      const response = await getPropertyById(id);

      setProperty(response.property);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(()=>{

    fetchProperty();

  },[]);

  if(!property){

    return (
      <OwnerLayout>

        <div className="text-2xl text-center">
          Loading Property...
        </div>

      </OwnerLayout>
    );
  }

  return (

    <OwnerLayout>

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-10">

          Property Details

        </h1>

        <PropertyDetails property={property} />

      </div>

    </OwnerLayout>
  );
};

export default PropertyDetailsPage;
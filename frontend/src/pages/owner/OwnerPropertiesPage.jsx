import { useEffect, useState } from "react";

import OwnerLayout from "../../layouts/OwnerLayout";

import PropertyList from "../../components/property/PropertyList";

import AddPropertyModal from "../../components/property/AddPropertyModal";

import AddTenantModal from "../../components/property/AddTenantModal";

import { getOwnerProperties } from "../../api/property/propertyApi";

import { useNavigate } from "react-router-dom";

const OwnerPropertiesPage = () => {

  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);

  const [openAddProperty, setOpenAddProperty] =
    useState(false);

  const [selectedProperty, setSelectedProperty] =
    useState(null);

  const fetchProperties = async()=>{

    try {

      const response = await getOwnerProperties();

      setProperties(response.properties);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(()=>{

    fetchProperties();

  },[]);

  return (

    <OwnerLayout>

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-wrap gap-4 justify-between items-center mb-10">

          <h1 className="text-4xl font-bold">
            Your Properties
          </h1>

          <div className="flex gap-4">

            <button
              onClick={() => setOpenAddProperty(true)}
              className="bg-black text-white px-5 py-3 rounded-xl"
            >
              Add Property
            </button>

            <button
              onClick={() => navigate("/owner/dashboard")}
              className="bg-blue-500 text-white px-5 py-3 rounded-xl"
            >
              View Dashboard
            </button>

          </div>

        </div>

        <PropertyList
          properties={properties}
          onAddTenant={(property)=>
            setSelectedProperty(property)
          }
        />

      </div>

      {
        openAddProperty && (

          <AddPropertyModal
            onClose={() =>
              setOpenAddProperty(false)
            }
            refresh={fetchProperties}
          />

        )
      }

      {
        selectedProperty && (

          <AddTenantModal
            property={selectedProperty}
            onClose={() =>
              setSelectedProperty(null)
            }
            refresh={fetchProperties}
          />

        )
      }

    </OwnerLayout>
  );
};

export default OwnerPropertiesPage;
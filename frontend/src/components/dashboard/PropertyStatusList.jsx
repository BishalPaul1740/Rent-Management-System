import PropertyStatusCard from "./PropertyStatusCard";

const PropertyStatusList = ({ properties }) => {

  return (

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">

      {
        properties.map((property)=>(

          <PropertyStatusCard
            key={property.rentId}
            property={property}
          />

        ))
      }

    </div>
  );
};

export default PropertyStatusList;
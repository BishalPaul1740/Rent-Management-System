import PropertyCard from "./PropertyCard";

const PropertyList = ({ properties, onAddTenant }) => {

  if (!properties.length) {

    return (
      <div className="bg-white p-10 rounded-2xl shadow-md text-center">

        <h2 className="text-2xl font-bold mb-3">
          No Properties Found
        </h2>

      </div>
    );
  }

  return (

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

      {
        properties.map((property) => (

          <PropertyCard
            key={property._id}
            property={property}
            onAddTenant={onAddTenant}
          />

        ))
      }

    </div>
  );
};

export default PropertyList;
// controllers/owner.controller.js
const Property = require("../models/property.model");
const Rent = require("../models/rent.model");

exports.getdata = async (ownerId) => {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  // 1. Fetch all properties (with tenant info)
  const properties = await Property.find({ owner: ownerId })
    .populate("tenant", "name email phone")
    .lean();

  if (!properties.length) return [];

  // 2. Extract property IDs
  const propertyIds = properties.map((p) => p._id);

  // 3. Fetch all rents for current month in ONE query
  const rents = await Rent.find({
    property: { $in: propertyIds },
    month,
    year,
  }).lean();

  // 4. Create fast lookup map
  const rentMap = new Map();
  rents.forEach((r) => {
    rentMap[r.property.toString()]=r;
  });

  // 5. Build dashboard response
  return properties.map((property) => {
    const rent = rentMap[property._id.toString()];

    return {
      propertyId: property._id,
      title: property.title,
      city: property.city,
      rentAmount: property.rentAmount,

      tenant: property.tenant
        ? {
            name: property.tenant.name,
            email: property.tenant.email,
            phone: property.tenant.phone,
          }
        : null,

      status: rent ? rent.status : "pending",
    };
  });
};


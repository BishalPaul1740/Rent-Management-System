const Property =
require("../models/property.model");

const Rent =
require("../models/rent.model");

const generateMonthlyRents =
async () => {

  try {

    console.log(
      "[RENT] Entry into generateMonthlyRent()"
    );

    const now = new Date();

    const month =
      now.getMonth() + 1;

    const year =
      now.getFullYear();

    console.log(`[RENT] Current month/year: ${month}/${year}`);

    // =========================
    // FIND OCCUPIED PROPERTIES
    // =========================

    const properties =
      await Property.find({

        isOccupied:true,

        tenant:{
          $ne:null,
        },
      });

    console.log(`[RENT] Properties fetched: ${properties.length}`);

    if (properties.length === 0) {
      console.log("[RENT] No properties matched the occupancy/tenant query");
    }

    // =========================
    // LOOP THROUGH PROPERTIES
    // =========================

    for (const property of properties) {
      console.log(`[RENT] Processing property: ${property.title || property._id} | tenant=${property.tenant} | owner=${property.owner}`);

      // CHECK EXISTING RENT

      const existingRent =
        await Rent.findOne({

          property:property._id,

          month,

          year,
        });

      console.log(`[RENT] Existing rent check for property ${property.title || property._id}:`, existingRent ? "FOUND" : "NOT FOUND");

      // SKIP IF EXISTS

      if (existingRent) {
        console.log(`[RENT] Skipping property ${property.title || property._id} because rent already exists for ${month}/${year}`);
        continue;
      }

      // CREATE DUE DATE

      const dueDate =
        new Date(

          year,

          month - 1,

          property.rentDueDay || 5
        );

      // CREATE RENT

      const createdRent = await Rent.create({

        property:property._id,

        tenant:property.tenant,

        owner:property.owner,

        amount:property.rentAmount,

        month,

        year,

        dueDate,

        status:"pending",
      });

      console.log(

        `[RENT] Rent created successfully for property ${property.title || property._id}:`, createdRent._id
      );
    }

    console.log(
      "[RENT] Monthly Rent Generation Complete"
    );

  } catch (error) {

    console.error("[RENT] Error generating monthly rents:", error);
  }
};

module.exports =
generateMonthlyRents;
const Property =
require("../models/property.model");

const Rent =
require("../models/rent.model");

const generateMonthlyRents =
async () => {

  try {

    console.log(
      "Generating Monthly Rents..."
    );

    const now = new Date();

    const month =
      now.getMonth() + 1;

    const year =
      now.getFullYear();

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

    // =========================
    // LOOP THROUGH PROPERTIES
    // =========================

    for (const property of properties) {

      // CHECK EXISTING RENT

      const existingRent =
        await Rent.findOne({

          property:property._id,

          month,

          year,
        });

      // SKIP IF EXISTS

      if (existingRent) {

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

      await Rent.create({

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

        `Rent generated for property ${property.title}`
      );
    }

    console.log(
      "Monthly Rent Generation Complete"
    );

  } catch (error) {

    console.log(error);
  }
};

module.exports =
generateMonthlyRents;
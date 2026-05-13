const Rent = require("../models/rent.model");

exports.getOwnerDashboard = async (req, res) => {
  try {
    // Logged in owner id
    const ownerId = req.user.userId;
    console.log(req.user)
    // Current month/year
    const currentDate = new Date();

    const currentMonth = currentDate.getMonth() + 1;
    console.log(currentMonth)
    const currentYear = currentDate.getFullYear();

    // Find all rents for current month
    const rents = await Rent.find({
      owner: ownerId,
      month: currentMonth,
      year: currentYear,
    })
      .populate({
        path: "property",
        select: "title address city state rentAmount",
      })
      .populate({
        path: "tenant",
        select: "name phone email",
      });
      console.log(rents)
    // Dashboard analytics
    let totalReceived = 0;
    let totalPending = 0;

    // Property-wise dashboard data
    const propertyStatus = rents.map((rent) => {
      // Revenue calculation
      if (rent.status === "paid") {
        totalReceived += rent.amount;
      } else {
        totalPending += rent.amount;
      }

      return {
        rentId: rent._id,

        property: {
          id: rent.property?._id,
          title: rent.property?.title,
          address: rent.property?.address,
          city: rent.property?.city,
          state: rent.property?.state,
        },

        tenant: {
          id: rent.tenant?._id,
          name: rent.tenant?.name,
          phone: rent.tenant?.phone,
          email: rent.tenant?.email,
        },

        rent: {
          amount: rent.amount,
          dueDate: rent.dueDate,
          status: rent.status,
          month: rent.month,
          year: rent.year,
        },
      };
    });

    // Final response
    res.status(200).json({
      success: true,

      analytics: {
        currentMonth,
        currentYear,
        totalProperties: propertyStatus.length,
        totalReceived,
        totalPending,
      },

      properties: propertyStatus,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to load dashboard",
      error: error.message,
    });
  }
};
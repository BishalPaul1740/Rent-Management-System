const Rent = require("../models/rent.model");
/// NOTE : This is just created for understanding and not used .
exports.addRent=async (req,res,property,propertyId,tenantId,ownerId,dueDate)=>{
    try{
            const now = new Date();
    const month = now.getMonth() + 1; // 0-based
    const year = now.getFullYear();

    // Prevent duplicate rent
    const existingRent = await Rent.findOne({
      property: propertyId,
      month,
      year,
    });

    if (!existingRent) {
      
      let result = await Rent.create({
        property: propertyId,
        tenant: tenantId,
        owner: ownerId,
        month,
        year,
        amount: property.rentAmount,
        dueDate,
      });
    }

    res.json({
      message: "Rent initialized",
      result
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}
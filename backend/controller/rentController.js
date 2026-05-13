const Rent = require("../models/rent.model");


// ==========================
// GET ALL RENTS
// ==========================

exports.getAllRents = async (req, res) => {
  try {

    const rents = await Rent.find()
      .populate("tenant", "name email")
      .populate("property", "title");

    return res.status(200).json({
      success: true,
      count: rents.length,
      rents,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// ==========================
// CREATE RENT
// ==========================

exports.createRent = async (req, res) => {
  try {

    const rent = await Rent.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Rent recorded",
      rent,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// get Tenant Rents


// exports.getTenantRents = async (req, res) => {

//   try {

//     const rents = await Rent.find({
//       tenant: req.user.userId
//     })
//     .populate("property", "title");

//     res.status(200).json({
//       success:true,
//       rents,
//     });

//   } catch (error) {

//     res.status(500).json({
//       success:false,
//       message:error.message,
//     });
//   }
// };


exports.getTenantRents = async (req, res) => {

  try {

    console.log("TENANT USER:", req.user);

    const rents = await Rent.find({
      tenant: req.user.userId
    });

    console.log("RENTS FOUND:", rents);

    res.status(200).json({
      success:true,
      rents,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success:false,
      message:error.message,
    });
  }
};
const Property = require("../models/property.model");
const User = require("../models/user.model");
const {addRent}=require("../utils/addRent")
const Rent = require("../models/rent.model");


// CREATE PROPERTY
exports.createProperty = async (req, res) => {
  console.log("USER:", req.user);
  console.log("BODY:", req.body);
  try {
     if (req.user.role !== "owner") {
      return res.status(403).json({ message: "Only owners can create property" });
     } 
     
    const {
      title,
      address,
      city, 
      state,
      rentAmount,
      description
    } = req.body;

    const property = await Property.create({
      owner: req.user.userId ,// updated
      title,
      address,
      rentAmount,
      description
    });

    res.status(201).json({
      message: "Property created successfully",
      property
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
    console.log(error)
  }
};


//ADD TENANT 

// Add Tenant to Property
exports.addTenant = async (req, res) => {
  try {
    console.log("USER:", req.user);

    const { id } = req.params; // property ID from URL
    const { username } = req.body;
    console.log(id);

    // 1. Find property
    const property = await Property.findById(id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    // 2. Check ownership
    if (property.owner.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (!username || !username.trim()) {
      return res.status(400).json({ message: "Username is required" });
    }

    // 3. Check tenant exists by username
    const resolvedTenant = await User.findOne({ username: username.trim() });

    if (!resolvedTenant || resolvedTenant.role !== "tenant") {
      return res.status(400).json({
        message: "Tenant with the provided username does not exist.",
      });
    }

    // 4. Check already occupied
    if (property.isOccupied) {
      return res.status(400).json({ message: "Property already occupied" });
    }

    // 5. Assign tenant
    property.tenant = resolvedTenant._id;
    property.isOccupied = true;

    const savedProperty = await property.save();

    const now = new Date();
    const month = now.getMonth() + 1; // 0-based
    const year = now.getFullYear();

    const dueDate = new Date(year, month - 1, property.rentDueDay);

    // Add new Rent
    // Prevent duplicate rent
    const existingRent = await Rent.findOne({
      property: id,
      month,
      year,
    });

    let rentRecord = existingRent;

    if (!existingRent) {
      rentRecord = await Rent.create({
        property: id,
        tenant: resolvedTenant._id,
        owner: property.owner,
        month,
        year,
        amount: property.rentAmount,
        dueDate,
        status: "pending",
      });
    }

    res.status(200).json({
      message: "Tenant added successfully & Rent Initialised",
      property: savedProperty,
      rent: rentRecord,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

exports.getOwnerProperties = async (req, res) => {

  try {

    const properties = await Property.find({
      owner: req.user.userId
    })
    .populate("tenant", "name email");

    res.status(200).json({
      success:true,
      properties,
    });

  } catch (error) {

    res.status(500).json({
      success:false,
      message:error.message,
    });
  }
};


exports.getPropertyById = async (req, res) => {

  try {

    const property = await Property.findById(req.params.id)
      .populate("tenant", "name email phone")
      .populate("owner", "name email phone");

    if (!property) {

      return res.status(404).json({
        success:false,
        message:"Property not found",
      });
    }

    res.status(200).json({
      success:true,
      property,
    });

  } catch (error) {

    res.status(500).json({
      success:false,
      message:error.message,
    });
  }
};


// get the tenant property

exports.getTenantProperty = async (req, res) => {

  try {
       console.log("TENANT USER:", req.user);
    const property = await Property.findOne({
      tenant: req.user.userId
    })
    .populate("owner", "name email phone");

    if (!property) {

      return res.status(404).json({
        success:false,
        message:"No property assigned",
      });
    }

    res.status(200).json({
      success:true,
      property,
    });

  } catch (error) {

    res.status(500).json({
      success:false,
      message:error.message,
    });
  }
};








































































































/*   ON Hold as of now (2/5/26)

// GET OWNER PROPERTIES
exports.getOwnerProperties = async (req, res) => {
  try {
    const properties = await Property.find({
      owner: req.user._id // ✅ updated
    });

    res.json(properties);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// UPDATE PROPERTY
exports.updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const updated = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// DELETE PROPERTY
exports.deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    if (property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await property.deleteOne();

    res.json({ message: "Property deleted successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// =======================
// GET PROPERTY BY ID
// =======================
exports.getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    res.json(property);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

*/
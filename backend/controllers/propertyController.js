const Property = require("../models/property.model");



// CREATE PROPERTY
exports.createProperty = async (req, res) => {
  console.log("USER:", req.user);
  console.log("BODY:", req.body);
  try {
    // if (req.user.role !== "owner") {
    //   return res.status(403).json({ message: "Only owners can create property" });
    // }

    const {
      title,
      address,
      city,
      state,
      rentAmount,
      description
    } = req.body;

    const property = await Property.create({
      owner: req.user._id, // ✅ updated
      title,
      address,
      city,
      state,
      rentAmount,
      description
    });

    res.status(201).json({
      message: "Property created successfully",
      property
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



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
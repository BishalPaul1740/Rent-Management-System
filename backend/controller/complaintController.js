const Complaint = require("../models/complaint.model");
const Property = require("../models/property.model");


// CREATE COMPLAINT
exports.createComplaint = async (req, res) => {
  try {
    const tenantId = req.user.userId;
    console.log(tenantId)
    const {
      propertyId,
      title,
      description,
      priority,
    } = req.body;

    // 1. Check property exists
    const property = await Property.findById(propertyId);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    // 2. Check tenant belongs to this property
    if (
      !property.tenant ||
      property.tenant.toString() !== tenantId.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not assigned to this property",
      });
    }

    // 3. Create complaint
    const complaint = await Complaint.create({
      property: propertyId,
      tenant: tenantId,
      owner: property.owner,
      title,
      description,
      priority,
    });

    res.status(201).json({
      success: true,
      message: "Complaint created successfully",
      complaint,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


// GET ALL COMPLAINTS FOR OWNER
exports.getOwnerComplaints = async (req, res) => {
  try {
    const ownerId = req.user.userId;

    const complaints = await Complaint.find({
      owner: ownerId,
    })
      .populate("tenant", "name email")
      .populate("property", "title address")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      complaints,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};
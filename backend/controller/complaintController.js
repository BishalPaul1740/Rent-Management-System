const Complaint = require("../models/complaint.model");
const Property = require("../models/property.model");


// CREATE COMPLAINT
exports.createComplaint = async (req, res) => {
  try {
    const tenantId = req.user.userId;
    console.log(tenantId)
    const {
      propertyId,
      description,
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
      
      description,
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


exports.updateComplaintStatus = async (req, res) => {
  try {
    const complaintId = req.params.id;
    const requestedStatus = req.body.status;
    const currentUserId = req.user?.userId;
    const currentUserRole = req.user?.role;

    if (!currentUserId) {
      return res.status(401).json({
        success: false,
        message: "User not authenticated",
      });
    }

    if (!requestedStatus) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    const normalizedStatus = requestedStatus === "completed" ? "resolved" : requestedStatus;

    const complaint = await Complaint.findById(complaintId);

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    const property = await Property.findById(complaint.property);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    if (complaint.status === "resolved" || complaint.status === "closed") {
      return res.status(400).json({
        success: false,
        message: "Complaint is already completed",
      });
    }

    if (currentUserRole === "owner") {
      if (property.owner.toString() !== currentUserId.toString()) {
        return res.status(403).json({
          success: false,
          message: "You are not authorized to update this complaint",
        });
      }

      if (normalizedStatus !== "in-progress") {
        return res.status(400).json({
          success: false,
          message: "Owners can only move complaints to In Progress",
        });
      }

      if (complaint.status !== "open") {
        return res.status(400).json({
          success: false,
          message: "Only open complaints can be marked as in progress",
        });
      }

      complaint.status = "in-progress";
      await complaint.save();

      return res.status(200).json({
        success: true,
        complaint,
      });
    }

    if (currentUserRole === "tenant") {
      if (complaint.tenant.toString() !== currentUserId.toString()) {
        return res.status(403).json({
          success: false,
          message: "You are not authorized to update this complaint",
        });
      }

      if (normalizedStatus !== "resolved") {
        return res.status(400).json({
          success: false,
          message: "Tenants can only mark complaints as completed",
        });
      }

      if (complaint.status !== "in-progress") {
        return res.status(400).json({
          success: false,
          message: "Only in progress complaints can be marked as completed",
        });
      }

      complaint.status = "resolved";
      await complaint.save();

      return res.status(200).json({
        success: true,
        complaint,
      });
    }

    return res.status(403).json({
      success: false,
      message: "Forbidden Access",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getTenantComplaints =
async (req, res) => {

  try {

    const complaints =
      await Complaint.find({

        tenant:req.user.userId
      })

      .populate(
        "property"
      );

    res.status(200).json({

      success:true,

      complaints,
    });

  } catch (error) {

    res.status(500).json({

      success:false,

      message:error.message,
    });
  }
};
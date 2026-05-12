const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },

    tenant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // title: {
    //   type: String,
    //   required: [true, "Complaint title is required"],
    //   trim: true,
    // },

    description: {
      type: String,
      required: [true, "Description is required"],
    },

    status: {
      type: String,
      enum: ["open", "in-progress", "resolved", "closed"],
      default: "open",
    },

    // priority: {
    //   type: String,
    //   enum: ["low", "medium", "high"],
    //   default: "medium",
    // },

    resolvedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for fast dashboard queries
complaintSchema.index({ owner: 1 });
complaintSchema.index({ tenant: 1 });
complaintSchema.index({ property: 1 });

module.exports = mongoose.model("Complaint", complaintSchema);
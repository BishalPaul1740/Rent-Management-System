const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: [true, "Property title is required"],
      trim: true,
    },

    address: {
      type: String,
      required: [true, "Address is required"],
    },

    city: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    rentAmount: {
      type: Number,
      required: [true, "Rent amount is required"],
    },

    tenant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null, // null means vacant
    },

    isOccupied: {
      type: Boolean,
      default: false,
    },

    rentDueDay: {
      type: Number,
      default: 5, // rent due on 5th of every month
      min: 1,
      max: 31,
    },

    description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
propertySchema.index({ owner: 1 });
propertySchema.index({ tenant: 1 });

module.exports = mongoose.model("Property", propertySchema);
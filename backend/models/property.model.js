const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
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

    

    rentAmount: {
      type: Number,
      required: [true, "Rent amount is required"],
      min: 0
    },

    tenant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true
    },

    isOccupied: {
      type: Boolean,
      default: false,
    },

    rentDueDay: {
      type: Number,
      default: 5,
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



module.exports = mongoose.model("Property", propertySchema);
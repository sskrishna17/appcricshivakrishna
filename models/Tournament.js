const mongoose = require("mongoose");

const tournamentSchema = new mongoose.Schema(
  {
    playerName: {
      type: String,
      required: true,
      trim: true,
    },
    // teamName REMOVED
    teamVillage: {
      type: String,
      required: true,
      trim: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    aadharNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      validate: {
        validator: function (v) {
          // Check if it contains only numbers and length is either 12 digits (standard Aadhar)
          return /^\d{12}$/.test(v);
        },
        message: 'Aadhar number must be 12 digits and contain only numbers'
      }
    },
    pnrNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    specialization: {
      type: String,
      required: true,
      enum: ["Batsman", "Bowler", "All-rounder", "Wicket Keeper"],
    },
    paymentImage: {
      type: String,
      required: true,
    },
    aadharImage: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Tournament", tournamentSchema);
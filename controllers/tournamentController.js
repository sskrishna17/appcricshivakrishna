const Tournament = require("../models/Tournament");

// Register new tournament participant
const registerTournament = async (req, res) => {
  try {
    const { playerName, teamVillage, phoneNumber, aadharNumber, pnrNumber, specialization } = req.body;

    // Validate required fields
    if (!playerName || !teamVillage || !phoneNumber || !aadharNumber || !pnrNumber || !specialization) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Validate Aadhar number format (12 digits only)
    const aadharRegex = /^\d{12}$/;
    if (!aadharRegex.test(aadharNumber)) {
      return res.status(400).json({
        success: false,
        message: "Aadhar number must be exactly 12 digits and contain only numbers",
      });
    }

    // Check for files
    if (!req.files || !req.files.paymentImage || !req.files.aadharImage) {
      return res.status(400).json({
        success: false,
        message: "Both payment image and aadhar image are required",
      });
    }

    // Check if phone number already exists
    const phoneExists = await Tournament.findOne({ phoneNumber });
    if (phoneExists) {
      return res.status(400).json({
        success: false,
        message: "Phone number already exists",
      });
    }

    // Check if Aadhar number already exists
    const aadharExists = await Tournament.findOne({ aadharNumber });
    if (aadharExists) {
      return res.status(400).json({
        success: false,
        message: "Aadhar number already exists",
      });
    }

    // Check if PNR already exists
    const pnrExists = await Tournament.findOne({ pnrNumber });
    if (pnrExists) {
      return res.status(400).json({
        success: false,
        message: "PNR number already exists",
      });
    }

    // Create new registration
    const data = await Tournament.create({
      playerName,
      teamVillage,
      phoneNumber,
      aadharNumber,
      pnrNumber,
      specialization,
      paymentImage: req.files.paymentImage[0].path,
      aadharImage: req.files.aadharImage[0].path,
    });

    return res.status(201).json({
      success: true,
      message: "Registration submitted successfully. Waiting for admin approval.",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all registrations
const getAllRegistrations = async (req, res) => {
  try {
    const data = await Tournament.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get single registration by ID
const getSingleRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Tournament.findById(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Approve registration
const approveRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Tournament.findByIdAndUpdate(
      id,
      { status: "Approved" },
      { new: true, runValidators: true }
    );

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Congratulations! Registration approved successfully.",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Reject registration
const rejectRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Tournament.findByIdAndUpdate(
      id,
      { status: "Rejected" },
      { new: true, runValidators: true }
    );

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Registration rejected",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete registration
const deleteRegistration = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await Tournament.findByIdAndDelete(id);

    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Registration deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  registerTournament,
  getAllRegistrations,
  getSingleRegistration,
  approveRegistration,
  rejectRegistration,
  deleteRegistration,
};
const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const {
  registerTournament,
  getAllRegistrations,
  getSingleRegistration,
  approveRegistration,
  rejectRegistration,
  deleteRegistration,
} = require("../controllers/tournamentController");

// Register route with file upload (both images)
router.post(
  "/register",
  upload.fields([
    { name: "paymentImage", maxCount: 1 },
    { name: "aadharImage", maxCount: 1 },
  ]),
  registerTournament
);

// Get all registrations
router.get("/all", getAllRegistrations);

// Get single registration
router.get("/:id", getSingleRegistration);

// Approve registration
router.put("/approve/:id", approveRegistration);

// Reject registration
router.put("/reject/:id", rejectRegistration);

// Delete registration (optional)
router.delete("/delete/:id", deleteRegistration);

module.exports = router;
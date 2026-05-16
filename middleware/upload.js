const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

// Configure Cloudinary storage
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: (req, file) => {
    // Determine folder based on field name
    let folder = "cricket-payments";
    if (file.fieldname === "aadharImage") {
      folder = "cricket-aadhar";
    }

    return {
      folder: folder,
      allowed_formats: ["jpg", "png", "jpeg", "pdf"],
      transformation: [{ width: 1000, height: 1000, crop: "limit" }]
    };
  },
});

// Create multer instance
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});


module.exports = upload;
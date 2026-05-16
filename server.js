const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const dns = require("dns");

dns.setDefaultResultOrder("ipv4first");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

console.log("Mongo URI =>", process.env.MONGO_URI);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    // Ping database
    await mongoose.connection.db.admin().ping();
    console.log("Pinged your deployment successfully!");
  })
  .catch((err) => {
    console.log("Mongo Error =>", err);
  });

// Routes
app.use("/api/tournament", require("./routes/tournamentRoutes"));

app.get("/", (req, res) => {
  res.send("Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
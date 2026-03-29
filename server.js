require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const studentRoutes = require("./routes/students");
const menuRoutes = require("./routes/menuItems");
const orderRoutes = require("./routes/orders");
const analyticsRoutes = require("./routes/analytics");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.json({ message: "API is running" });
});

// Routes
app.use("/students", studentRoutes);
app.use("/menu-items", menuRoutes);
app.use("/orders", orderRoutes);
app.use("/analytics", analyticsRoutes);

// Connect DB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT, () => {
      console.log("Server running on port " + process.env.PORT);
    });
  })
  .catch((err) => console.log(err));

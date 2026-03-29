const express = require("express");
const mongoose = require("mongoose");
const Order = require("../models/Order");

const router = express.Router();

router.get("/total-spent/:id", async (req, res) => {
  const id = req.params.id;

  const result = await Order.aggregate([
    { $match: { student: new mongoose.Types.ObjectId(id) } },
    { $group: { _id: null, total: { $sum: "$totalPrice" } } },
  ]);

  res.json({ totalSpent: result[0]?.total || 0 });
});

module.exports = router;

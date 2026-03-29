const express = require("express");
const Order = require("../models/Order");
const MenuItem = require("../models/MenuItem");

const router = express.Router();

async function calculateTotal(items) {
  const menuItems = await MenuItem.find({
    _id: { $in: items.map((i) => i.menuItem) },
  });

  let total = 0;
  items.forEach((i) => {
    const m = menuItems.find((x) => x._id.toString() === i.menuItem);
    if (!m) throw Error("Invalid item");
    total += m.price * i.quantity;
  });

  return total;
}

router.post("/", async (req, res) => {
  try {
    const total = await calculateTotal(req.body.items);

    const order = new Order({
      ...req.body,
      totalPrice: total,
    });

    res.status(201).json(await order.save());
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
  // GET /orders (with pagination)
  router.get("/", async (req, res) => {
    try {
      // Step 1: Get page & limit from query
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 2;

      // Step 2: Calculate skip
      const skip = (page - 1) * limit;

      // Step 3: Get orders
      const orders = await Order.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("student")
        .populate("items.menuItem");

      // Step 4: Count total orders
      const total = await Order.countDocuments();

      // Step 5: Send response
      res.json({
        totalOrders: total,
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        data: orders,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: err.message });
    }
  });
});

module.exports = router;

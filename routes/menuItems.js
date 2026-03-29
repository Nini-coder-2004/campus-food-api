const express = require("express");
const MenuItem = require("../models/MenuItem");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const item = new MenuItem(req.body);
    res.status(201).json(await item.save());
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const items = await MenuItem.find().sort({ createdAt: -1 });
  res.json(items);
});

router.get("/search", async (req, res) => {
  const { name, category } = req.query;
  let filter = {};

  if (name) filter.name = { $regex: name, $options: "i" };
  if (category) filter.category = category;

  res.json(await MenuItem.find(filter));
});

module.exports = router;

// 📁 routes/itemRoutes.js

const authenticateToken = require("../middleware/authMiddleware");
const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// ✅ GET all items - protected route
router.get('/', authenticateToken, async (req, res) => {
  try {
    const items = await Item.find().populate("createdBy", "username email");
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// ✅ POST a new item - protected route
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { title, description, image, startingPrice } = req.body;

    const newItem = new Item({
      title,
      description,
      image,
      startingPrice,
      currentBid: startingPrice,
      createdBy: req.user.id
    });

    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Invalid item data' });
  }
});

module.exports = router;


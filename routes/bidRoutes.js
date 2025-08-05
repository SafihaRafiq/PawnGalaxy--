const express = require('express');
const router = express.Router();
const Bid = require('../models/Bid');
const authenticateToken = require('../middleware/authMiddleware');

// Get all bids for an item
router.get('/:itemId', async (req, res) => {
  try {
    const bids = await Bid.find({ itemId: req.params.itemId }).sort({ bidAmount: -1 });
    res.json(bids);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch bids' });
  }
});

// Place a new bid (protected)
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { itemId, bidAmount } = req.body;

    const newBid = new Bid({
      itemId,
      userEmail: req.user.email,
      bidAmount
    });

    await newBid.save();
    res.status(201).json({ message: 'Bid placed successfully', newBid });
  } catch (err) {
    res.status(400).json({ error: 'Failed to place bid' });
  }
});

module.exports = router;

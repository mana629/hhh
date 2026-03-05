const express = require('express');
const Quote = require('../models/Quote');
const router = express.Router();

// Request quote
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, serviceType, coverage } = req.body;

    // Validation
    if (!name || !email || !serviceType) {
      return res.status(400).json({ message: 'Name, email, and service type are required' });
    }

    // Generate quote number
    const quoteNumber = 'QT-' + Date.now();

    // Calculate estimated price (simple calculation)
    const basePrices = {
      health: 50,
      auto: 80,
      home: 100,
      life: 30,
      business: 150,
      travel: 20
    };

    const estimatedPrice = basePrices[serviceType] || 50;

    // Set expiry to 30 days
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 30);

    const quote = new Quote({
      quoteNumber,
      name,
      email,
      phone,
      serviceType,
      coverage,
      estimatedPrice,
      expiresAt
    });

    await quote.save();
    res.status(201).json({ message: 'Quote request submitted', quote });
  } catch (error) {
    res.status(500).json({ message: 'Error requesting quote', error: error.message });
  }
});

// Get all quotes (Admin only)
router.get('/', async (req, res) => {
  try {
    const quotes = await Quote.find().sort({ createdAt: -1 });
    res.json(quotes);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quotes', error: error.message });
  }
});

// Get quote by ID
router.get('/:id', async (req, res) => {
  try {
    const quote = await Quote.findById(req.params.id);

    if (!quote) {
      return res.status(404).json({ message: 'Quote not found' });
    }

    res.json(quote);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quote', error: error.message });
  }
});

// Update quote status (Admin only)
router.put('/:id', async (req, res) => {
  try {
    const { status, estimatedPrice } = req.body;

    const quote = await Quote.findByIdAndUpdate(
      req.params.id,
      { status, estimatedPrice },
      { new: true, runValidators: true }
    );

    if (!quote) {
      return res.status(404).json({ message: 'Quote not found' });
    }

    res.json({ message: 'Quote updated', quote });
  } catch (error) {
    res.status(500).json({ message: 'Error updating quote', error: error.message });
  }
});

// Get quotes by email
router.get('/email/:email', async (req, res) => {
  try {
    const quotes = await Quote.find({ email: req.params.email }).sort({ createdAt: -1 });
    res.json(quotes);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching quotes', error: error.message });
  }
});

module.exports = router;

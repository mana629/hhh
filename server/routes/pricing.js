const express = require('express');
const Pricing = require('../models/Pricing');
const router = express.Router();

// Get all pricing plans
router.get('/', async (req, res) => {
  try {
    const { serviceType } = req.query;
    const query = { isActive: true };

    if (serviceType) {
      query.serviceType = serviceType;
    }

    const pricing = await Pricing.find(query);
    res.json(pricing);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching pricing', error: error.message });
  }
});

// Get pricing by ID
router.get('/:id', async (req, res) => {
  try {
    const pricing = await Pricing.findById(req.params.id);
    if (!pricing) {
      return res.status(404).json({ message: 'Pricing plan not found' });
    }
    res.json(pricing);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching pricing', error: error.message });
  }
});

// Create pricing plan (Admin only)
router.post('/', async (req, res) => {
  try {
    const { planName, price, billingCycle, serviceType, features } = req.body;

    if (!planName || !price || !serviceType) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const pricing = new Pricing({
      planName,
      price,
      billingCycle,
      serviceType,
      features
    });

    await pricing.save();
    res.status(201).json({ message: 'Pricing plan created', pricing });
  } catch (error) {
    res.status(500).json({ message: 'Error creating pricing plan', error: error.message });
  }
});

// Update pricing plan (Admin only)
router.put('/:id', async (req, res) => {
  try {
    const pricing = await Pricing.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!pricing) {
      return res.status(404).json({ message: 'Pricing plan not found' });
    }

    res.json({ message: 'Pricing plan updated', pricing });
  } catch (error) {
    res.status(500).json({ message: 'Error updating pricing plan', error: error.message });
  }
});

// Delete pricing plan (Admin only)
router.delete('/:id', async (req, res) => {
  try {
    const pricing = await Pricing.findByIdAndDelete(req.params.id);

    if (!pricing) {
      return res.status(404).json({ message: 'Pricing plan not found' });
    }

    res.json({ message: 'Pricing plan deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting pricing plan', error: error.message });
  }
});

module.exports = router;

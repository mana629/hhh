const express = require('express');
const Policy = require('../models/Policy');
const User = require('../models/User');
const router = express.Router();

// Create policy
router.post('/', async (req, res) => {
  try {
    const { user, serviceType, planType, startDate, endDate, premium, coverageAmount } = req.body;

    // Validation
    if (!user || !serviceType || !planType || !startDate || !endDate || !premium || !coverageAmount) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    // Verify user exists
    const userExists = await User.findById(user);
    if (!userExists) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Generate policy number
    const policyNumber = 'POL-' + Date.now();

    const policy = new Policy({
      policyNumber,
      user,
      serviceType,
      planType,
      startDate,
      endDate,
      premium,
      coverageAmount,
      renewalDate: new Date(new Date(endDate).getTime() + 24*60*60*1000) // One day before expiry
    });

    await policy.save();

    // Add policy to user
    userExists.policies.push(policy._id);
    await userExists.save();

    res.status(201).json({ message: 'Policy created successfully', policy });
  } catch (error) {
    res.status(500).json({ message: 'Error creating policy', error: error.message });
  }
});

// Get all policies
router.get('/', async (req, res) => {
  try {
    const policies = await Policy.find()
      .populate('user', '-password')
      .sort({ createdAt: -1 });
    res.json(policies);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching policies', error: error.message });
  }
});

// Get policy by ID
router.get('/:id', async (req, res) => {
  try {
    const policy = await Policy.findById(req.params.id)
      .populate('user', '-password');

    if (!policy) {
      return res.status(404).json({ message: 'Policy not found' });
    }

    res.json(policy);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching policy', error: error.message });
  }
});

// Update policy
router.put('/:id', async (req, res) => {
  try {
    const policy = await Policy.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('user', '-password');

    if (!policy) {
      return res.status(404).json({ message: 'Policy not found' });
    }

    res.json({ message: 'Policy updated', policy });
  } catch (error) {
    res.status(500).json({ message: 'Error updating policy', error: error.message });
  }
});

// Delete policy
router.delete('/:id', async (req, res) => {
  try {
    const policy = await Policy.findByIdAndDelete(req.params.id);

    if (!policy) {
      return res.status(404).json({ message: 'Policy not found' });
    }

    // Remove policy from user
    await User.findByIdAndUpdate(policy.user, {
      $pull: { policies: policy._id }
    });

    res.json({ message: 'Policy deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting policy', error: error.message });
  }
});

// Get policies by user
router.get('/user/:userId', async (req, res) => {
  try {
    const policies = await Policy.find({ user: req.params.userId })
      .populate('user', '-password')
      .sort({ createdAt: -1 });
    res.json(policies);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user policies', error: error.message });
  }
});

module.exports = router;

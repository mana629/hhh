const express = require('express');
const Claim = require('../models/Claim');
const Policy = require('../models/Policy');
const router = express.Router();

// Submit a claim
router.post('/', async (req, res) => {
  try {
    const { policy, user, claimType, incidentDate, description, claimAmount } = req.body;

    // Validation
    if (!policy || !user || !claimType || !incidentDate || !description || !claimAmount) {
      return res.status(400).json({ message: 'All required fields must be provided' });
    }

    // Verify policy exists
    const policyExists = await Policy.findById(policy);
    if (!policyExists) {
      return res.status(404).json({ message: 'Policy not found' });
    }

    // Generate claim number
    const claimNumber = 'CLM-' + Date.now();

    const claim = new Claim({
      claimNumber,
      policy,
      user,
      claimType,
      incidentDate,
      description,
      claimAmount
    });

    await claim.save();
    res.status(201).json({ message: 'Claim submitted successfully', claim });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting claim', error: error.message });
  }
});

// Get all claims
router.get('/', async (req, res) => {
  try {
    const claims = await Claim.find()
      .populate('policy')
      .populate('user', '-password')
      .sort({ createdAt: -1 });
    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching claims', error: error.message });
  }
});

// Get claim by ID
router.get('/:id', async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id)
      .populate('policy')
      .populate('user', '-password');

    if (!claim) {
      return res.status(404).json({ message: 'Claim not found' });
    }

    res.json(claim);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching claim', error: error.message });
  }
});

// Update claim (Admin)
router.put('/:id', async (req, res) => {
  try {
    const { status, approvedAmount, reason, reviewedBy } = req.body;

    const claim = await Claim.findById(req.params.id);
    if (!claim) {
      return res.status(404).json({ message: 'Claim not found' });
    }

    // Update fields
    if (status) claim.status = status;
    if (approvedAmount) claim.approvedAmount = approvedAmount;
    if (reason) claim.reason = reason;
    if (reviewedBy) {
      claim.reviewedBy = reviewedBy;
      claim.reviewedAt = new Date();
    }

    if (status === 'paid') {
      claim.paidDate = new Date();
    }

    await claim.save();
    res.json({ message: 'Claim updated', claim });
  } catch (error) {
    res.status(500).json({ message: 'Error updating claim', error: error.message });
  }
});

// Get claims by user
router.get('/user/:userId', async (req, res) => {
  try {
    const claims = await Claim.find({ user: req.params.userId })
      .populate('policy')
      .sort({ createdAt: -1 });
    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user claims', error: error.message });
  }
});

module.exports = router;

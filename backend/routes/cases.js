const express = require('express');
const router = express.Router();
const { verifyToken, requireRole } = require('../middleware/auth');
const Case = require('../models/Case');

// @route   POST /api/cases
// @desc    Create a case (Submit form)
// @access  Public (Temporary for easy testing)
router.post('/', async (req, res) => {
  try {
    const { category, severity, department, location, description, isAnonymous } = req.body;
    
    // Generate a simple unique tracking ID
    const trackingId = 'NEO-2024-' + Math.floor(1000 + Math.random() * 9000);

    const newCase = new Case({
      trackingId,
      category,
      severity,
      department,
      location,
      description,
      isAnonymous
    });

    const savedCase = await newCase.save();
    res.status(201).json(savedCase);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/cases
// @desc    Get all cases
// @access  Private (Case Manager, Secretariat / Management)
router.get('/', [verifyToken, requireRole(['Case Manager', 'Secretariat / Management', 'Admin (IT)'])], (req, res) => {
  // Placeholder logic for fetching cases
  res.status(200).json({ message: 'Fetch cases placeholder' });
});

// @route   PUT /api/cases/:id/status
// @desc    Update case status
// @access  Private (Case Manager)
router.put('/:id/status', [verifyToken, requireRole(['Case Manager', 'Admin (IT)'])], (req, res) => {
  // Placeholder logic for updating case
  res.status(200).json({ message: 'Update case status placeholder' });
});

module.exports = router;

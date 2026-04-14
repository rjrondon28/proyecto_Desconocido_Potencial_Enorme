const express = require('express');
const router = express.Router();
const Newsletter = require('../models/Newsletter');

router.post('/', async (req, res) => {
  try {
    const newsletter = new Newsletter(req.body);
    await newsletter.save();
    res.status(201).json({
      success: true,
      message: 'Successfully subscribed to newsletter!',
      data: newsletter
    });
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({
        success: false,
        message: 'Email already subscribed'
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Error subscribing to newsletter',
        error: error.message
      });
    }
  }
});

router.get('/', async (req, res) => {
  try {
    const subscribers = await Newsletter.find().sort({ subscribedAt: -1 });
    res.json(subscribers);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching subscribers',
      error: error.message
    });
  }
});

module.exports = router;

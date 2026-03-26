const router = require('express').Router();
const Feedback = require('../models/Feedback');

router.post('/', async (req, res) => {
  const { rating, comment, userName, userEmail, productId, productName } = req.body || {};

  if (!rating) {
    return res
      .status(400)
      .json({ success: false, message: 'Rating is required' });
  }

  if (rating < 1 || rating > 5) {
    return res
      .status(400)
      .json({ success: false, message: 'Rating must be between 1 and 5' });
  }

  try {
    // Save feedback to database
    const feedbackData = await Feedback.create({
      rating,
      comment: comment || '',
      userName: userName || 'Anonymous',
      userEmail: userEmail || '',
      productId: productId || null,
      productName: productName || '',
      timestamp: new Date(),
      type: productId ? 'product-feedback' : 'feedback'
    });

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      data: feedbackData,
    });
  } catch (error) {
    console.error('Feedback submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit feedback',
    });
  }
});

// Get all feedback (for admin)
router.get('/', async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: feedbacks,
    });
  } catch (error) {
    console.error('Get feedback error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get feedback',
    });
  }
});

// Get feedbacks for a specific product
router.get('/product/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    const feedbacks = await Feedback.find({ productId }).sort({ createdAt: -1 });
    res.json({
      success: true,
      data: feedbacks,
    });
  } catch (error) {
    console.error('Get product feedback error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get product feedback',
    });
  }
});

module.exports = router;

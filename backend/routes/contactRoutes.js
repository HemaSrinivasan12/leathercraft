const router = require('express').Router();

router.post('/', async (req, res) => {
  const { name, email, message, type } = req.body || {};

  if (!name || !email || !message) {
    return res
      .status(400)
      .json({ success: false, message: 'Name, email and message are required' });
  }

  // Minimal working endpoint for contact submissions.
  res.status(201).json({
    success: true,
    message: 'Message received successfully',
    data: { name, email, message, type: type || 'contact' },
  });
});

module.exports = router;

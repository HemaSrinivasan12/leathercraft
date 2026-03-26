const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema(
  {
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, trim: true, maxlength: 500, default: '' },
    userName: { type: String, default: 'Anonymous' },
    userEmail: { type: String, default: '' },
    productId: { type: String, default: null },
    productName: { type: String, default: '' },
    timestamp: { type: Date, default: Date.now },
    type: { type: String, default: 'feedback' },
    status: {
      type: String,
      enum: ['pending', 'reviewed', 'resolved'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Feedback', feedbackSchema);

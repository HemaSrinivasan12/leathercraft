const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        quantity: { type: Number, default: 1 },
        price: { type: Number },
        name: { type: String }
      },
    ],
    total: { type: Number, required: true },
    status: {
      type: String,
      enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
      default: 'Pending',
    },
    address: { type: String },
    phone: { type: String },
    notes: { type: String },
    paymentMethod: { type: String, default: 'COD' },
    customerInfo: {
      name: { type: String },
      email: { type: String },
      phone: { type: String },
      address: { type: String },
      city: { type: String },
      pincode: { type: String }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);


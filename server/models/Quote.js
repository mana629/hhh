const mongoose = require('mongoose');

const quoteSchema = new mongoose.Schema(
  {
    quoteNumber: {
      type: String,
      required: true,
      unique: true
    },
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      lowercase: true
    },
    phone: {
      type: String
    },
    serviceType: {
      type: String,
      enum: ['health', 'auto', 'home', 'life', 'business', 'travel'],
      required: true
    },
    coverage: {
      type: String
    },
    estimatedPrice: {
      type: Number
    },
    status: {
      type: String,
      enum: ['pending', 'sent', 'accepted', 'rejected'],
      default: 'pending'
    },
    expiresAt: {
      type: Date
    },
    details: {
      type: Object
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Quote', quoteSchema);

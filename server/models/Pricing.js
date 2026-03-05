const mongoose = require('mongoose');

const pricingSchema = new mongoose.Schema(
  {
    planName: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    billingCycle: {
      type: String,
      enum: ['monthly', 'yearly'],
      default: 'monthly'
    },
    serviceType: {
      type: String,
      required: true
    },
    features: [{
      type: String
    }],
    isFeatured: {
      type: Boolean,
      default: false
    },
    discount: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Pricing', pricingSchema);

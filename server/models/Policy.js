const mongoose = require('mongoose');

const policySchema = new mongoose.Schema(
  {
    policyNumber: {
      type: String,
      required: true,
      unique: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    serviceType: {
      type: String,
      enum: ['health', 'auto', 'home', 'life', 'business', 'travel'],
      required: true
    },
    planType: {
      type: String,
      enum: ['basic', 'professional', 'premium'],
      required: true
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      required: true
    },
    premium: {
      type: Number,
      required: true
    },
    coverageAmount: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'expired', 'cancelled'],
      default: 'active'
    },
    documents: [{
      fileName: String,
      url: String,
      uploadedAt: Date
    }],
    renewalDate: {
      type: Date
    },
    autoRenewal: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Policy', policySchema);

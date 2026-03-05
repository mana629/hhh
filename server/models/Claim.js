const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema(
  {
    claimNumber: {
      type: String,
      required: true,
      unique: true
    },
    policy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Policy',
      required: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    claimType: {
      type: String,
      required: true
    },
    incidentDate: {
      type: Date,
      required: true
    },
    filedDate: {
      type: Date,
      default: Date.now
    },
    description: {
      type: String,
      required: true
    },
    claimAmount: {
      type: Number,
      required: true
    },
    approvedAmount: {
      type: Number
    },
    status: {
      type: String,
      enum: ['pending', 'under-review', 'approved', 'denied', 'paid'],
      default: 'pending'
    },
    reason: {
      type: String
    },
    documents: [{
      fileName: String,
      url: String,
      uploadedAt: Date
    }],
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin'
    },
    reviewedAt: {
      type: Date
    },
    paidDate: {
      type: Date
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Claim', claimSchema);

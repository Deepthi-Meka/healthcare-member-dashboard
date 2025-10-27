const mongoose = require('mongoose');

const healthInsuranceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  policyNumber: {
    type: String,
    required: true,
    unique: true
  },
  insuranceProvider: {
    name: { type: String, required: true },
    contactNumber: String,
    website: String,
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String
    }
  },
  planDetails: {
    planName: { type: String, required: true },
    planType: {
      type: String,
      enum: ['HMO', 'PPO', 'EPO', 'POS', 'HDHP'],
      required: true
    },
    coverage: {
      type: String,
      enum: ['individual', 'family', 'spouse'],
      required: true
    },
    tier: {
      type: String,
      enum: ['bronze', 'silver', 'gold', 'platinum'],
      required: true
    }
  },
  coverage: {
    effectiveDate: { type: Date, required: true },
    expirationDate: { type: Date, required: true },
    deductible: {
      individual: { type: Number, required: true },
      family: Number
    },
    outOfPocketMax: {
      individual: { type: Number, required: true },
      family: Number
    },
    copayments: {
      primaryCare: Number,
      specialist: Number,
      urgentCare: Number,
      emergencyRoom: Number
    },
    coinsurance: {
      inNetwork: { type: Number, default: 80 },
      outOfNetwork: { type: Number, default: 60 }
    }
  },
  benefits: {
    preventiveCare: { type: Boolean, default: true },
    prescriptionDrugs: { type: Boolean, default: true },
    mentalHealth: { type: Boolean, default: true },
    dental: { type: Boolean, default: false },
    vision: { type: Boolean, default: false },
    maternityNewborn: { type: Boolean, default: true },
    pediatricServices: { type: Boolean, default: true }
  },
  dependents: [{
    name: String,
    relationship: String,
    dateOfBirth: Date,
    memberId: String
  }],
  status: {
    type: String,
    enum: ['active', 'inactive', 'pending', 'cancelled'],
    default: 'active'
  },
  documents: [{
    type: String,
    name: String,
    url: String,
    uploadDate: { type: Date, default: Date.now }
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for coverage status
healthInsuranceSchema.virtual('coverageStatus').get(function() {
  const now = new Date();
  if (now < this.coverage.effectiveDate) return 'pending';
  if (now > this.coverage.expirationDate) return 'expired';
  return 'active';
});

// Virtual for days until expiration
healthInsuranceSchema.virtual('daysUntilExpiration').get(function() {
  const now = new Date();
  const expiration = new Date(this.coverage.expirationDate);
  const diffTime = expiration - now;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// Index for performance
healthInsuranceSchema.index({ userId: 1, policyNumber: 1 });
healthInsuranceSchema.index({ 'coverage.effectiveDate': 1, 'coverage.expirationDate': 1 });

module.exports = mongoose.model('HealthInsurance', healthInsuranceSchema);
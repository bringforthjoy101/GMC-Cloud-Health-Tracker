const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Resource name is required'],
    trim: true,
    maxlength: 200,
  },
  type: {
    type: String,
    enum: ['hospital', 'clinic', 'pharmacy', 'lab', 'ambulance', 'blood_bank', 'mental_health', 'rehab'],
    required: [true, 'Resource type is required'],
  },
  description: {
    type: String,
    trim: true,
    maxlength: 1000,
  },
  category: {
    type: String,
    enum: ['primary_care', 'emergency', 'specialist', 'dental', 'maternal', 'pediatric', 'mental_health', 'community'],
    required: [true, 'Category is required'],
  },
  address: {
    street: { type: String, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, trim: true },
    zipCode: { type: String, trim: true },
    country: { type: String, default: 'South Africa', trim: true },
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
    },
    coordinates: {
      type: [Number],
      default: [0, 0],
      validate: {
        validator: (v) => v.length === 2,
        message: 'Coordinates must be [longitude, latitude]',
      },
    },
  },
  contact: {
    phone: { type: String, trim: true },
    email: { type: String, trim: true },
    website: { type: String, trim: true },
  },
  operatingHours: {
    monday: { open: String, close: String },
    tuesday: { open: String, close: String },
    wednesday: { open: String, close: String },
    thursday: { open: String, close: String },
    friday: { open: String, close: String },
    saturday: { open: String, close: String },
    sunday: { open: String, close: String },
  },
  services: [{
    type: String,
    trim: true,
  }],
  capacity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical', 'unknown'],
    default: 'unknown',
  },
  isFree: {
    type: Boolean,
    default: false,
  },
  acceptsInsurance: {
    type: Boolean,
    default: false,
  },
  insuranceProviders: [{
    type: String,
    trim: true,
  }],
  accessibility: {
    wheelchairAccessible: { type: Boolean, default: false },
    signLanguageAvailable: { type: Boolean, default: false },
    publicTransportNearby: { type: Boolean, default: false },
  },
  averageRating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0,
  },
  reviewCount: {
    type: Number,
    default: 0,
  },
  verifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Geospatial index for location-based queries
resourceSchema.index({ location: '2dsphere' });
// Text index for search
resourceSchema.index({ name: 'text', description: 'text', services: 'text' });
// Compound index for type + category filtering
resourceSchema.index({ type: 1, category: 1 });
// Index for city-based queries
resourceSchema.index({ 'address.city': 1 });

resourceSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Resource', resourceSchema);
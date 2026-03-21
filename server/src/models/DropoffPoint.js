const mongoose = require('mongoose');

const dropoffPointSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    latitude: {
      type: Number,
      required: true,
    },
    longitude: {
      type: Number,
      required: true,
    },
    acceptedWasteTypes: {
      type: [String],
      required: true,
      default: [],
    },
    hours: {
      type: String,
      default: 'Mon-Sat, 9:00 AM - 6:00 PM',
    },
    phone: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

dropoffPointSchema.index({ name: 'text', address: 'text', city: 'text' });

module.exports = mongoose.model('DropoffPoint', dropoffPointSchema);

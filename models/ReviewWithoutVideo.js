const mongoose = require("mongoose");

const reviewWithoutVideoSchema = new mongoose.Schema({
  name: {
    type: String,
    required: false, // Changed from true
  },
  profileImage: {
    type: String,
    required: false, // Changed from true
  },
  position: {
    type: String,
    required: false, // Changed from true
  },
  quote: {
    type: String,
    required: false, // Changed from true
  },
  views: {
    type: String,
    required: false, // Changed from true
  },
  subscribers: {
    type: String,
    required: false, // Changed from true
  },
  joined: {
    type: String,
    required: false, // Changed from true
  },
  results: {
    type: String,
    required: false, // Changed from true
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Limit to 8 reviews without video
reviewWithoutVideoSchema.statics.getActiveReviews = function () {
  return this.find({ isActive: true }).sort({ createdAt: -1 }).limit(8);
};

module.exports = mongoose.model("ReviewWithoutVideo", reviewWithoutVideoSchema);

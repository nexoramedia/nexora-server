const mongoose = require("mongoose");

const reviewWithVideoSchema = new mongoose.Schema({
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
  videoUrl: {
    type: String,
    required: false, // Changed from true
  },
  thumbnailUrl: {
    type: String,
    required: false, // Made explicit (was already optional)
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

// Limit to 4 reviews with video
reviewWithVideoSchema.statics.getActiveReviews = function () {
  return this.find({ isActive: true }).sort({ createdAt: -1 }).limit(4);
};

module.exports = mongoose.model("ReviewWithVideo", reviewWithVideoSchema);

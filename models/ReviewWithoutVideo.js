const mongoose = require("mongoose");

const reviewWithoutVideoSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide a name"],
  },
  profileImage: {
    // Changed from initials
    type: String,
    required: [true, "Please provide profile image URL"],
  },
  position: {
    type: String,
    required: [true, "Please provide position/company"],
  },
  quote: {
    type: String,
    required: [true, "Please provide review quote"],
  },
  views: {
    type: String,
    required: [true, "Please provide views count"],
  },
  subscribers: {
    type: String,
    required: [true, "Please provide subscribers count"],
  },
  joined: {
    type: String,
    required: [true, "Please provide join date"],
  },
  results: {
    type: String,
    required: [true, "Please provide results timeline"],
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

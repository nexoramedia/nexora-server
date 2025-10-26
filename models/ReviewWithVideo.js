const mongoose = require("mongoose");

const reviewWithVideoSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please provide a name"],
  },
  profileImage: {
    type: String,
    required: [true, "Please provide a profile image URL"],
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
  videoUrl: {
    type: String,
    required: [true, "Please provide video URL"],
  },
  thumbnailUrl: {
    type: String,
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

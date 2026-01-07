const mongoose = require("mongoose");

const videoReelSchema = new mongoose.Schema({
  title: {
    type: String,
    required: false, // Changed from true
  },
  description: {
    type: String,
    required: false, // Made explicit (was already optional)
  },
  videoUrl: {
    type: String,
    required: false, // Changed from true
  },
  thumbnailUrl: {
    type: String,
    required: false, // Made explicit (was already optional)
  },
  category: {
    type: String,
    required: true, // Changed from true
    enum: {
      values: [
        "youtube",
        "shorts",
        "podcasts",
        "ads-vsl",
        "introduction",
        "case-study",
      ],
      message:
        "Category must be one of: youtube, shorts, saas, ads-vsl, introduction, case-study",
    },
  },
  tags: [String],
  isBest: {
    type: Boolean,
    default: false,
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
    required: false, // Changed from true
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("VideoReel", videoReelSchema);

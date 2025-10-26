const mongoose = require("mongoose");

const videoReelSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please enter a title"],
  },
  description: {
    type: String,
  },
  videoUrl: {
    type: String,
    required: [true, "Please provide a video URL"],
  },
  thumbnailUrl: {
    type: String,
  },
  category: {
    type: String,
    required: [true, "Please enter a category"],
    enum: {
      values: [
        "youtube",
        "shorts",
        "saas",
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
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("VideoReel", videoReelSchema);

const mongoose = require("mongoose");

const faqSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "FAQ question is required"],
      unique: true,
      trim: true,
      maxlength: [500, "Question cannot exceed 500 characters"],
    },
    answer: {
      type: String,
      required: [true, "FAQ answer is required"],
      trim: true,
      maxlength: [2000, "Answer cannot exceed 2000 characters"],
    },
  },
  { timestamps: true }
);

// Static method to get all FAQs with limit of 6
faqSchema.statics.getAllFAQs = function () {
  return this.find().sort({ createdAt: -1 }).limit(6);
};

const FAQ = mongoose.model("FAQ", faqSchema);
module.exports = FAQ;

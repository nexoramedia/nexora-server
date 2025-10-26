const ReviewWithoutVideo = require("../models/ReviewWithoutVideo");

exports.getAllReviewsWithoutVideo = async (req, res, next) => {
  try {
    const reviews = await ReviewWithoutVideo.getActiveReviews();

    res.status(200).json({
      status: "success",
      results: reviews.length,
      data: {
        reviews,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.createReviewWithoutVideo = async (req, res, next) => {
  try {
    const {
      name,
      profileImage, // Changed from initials
      position,
      quote,
      views,
      subscribers,
      joined,
      results,
    } = req.body;

    // Check if we already have 8 active reviews
    const reviewCount = await ReviewWithoutVideo.countDocuments({
      isActive: true,
    });
    if (reviewCount >= 8) {
      return res.status(400).json({
        status: "fail",
        message:
          "Maximum limit of 8 reviews without video reached. Please deactivate an existing review to add a new one.",
      });
    }

    const newReview = await ReviewWithoutVideo.create({
      name,
      profileImage, // Changed from initials
      position,
      quote,
      views,
      subscribers,
      joined,
      results,
    });

    res.status(201).json({
      status: "success",
      data: {
        review: newReview,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.updateReviewWithoutVideo = async (req, res, next) => {
  try {
    const review = await ReviewWithoutVideo.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!review) {
      return res.status(404).json({
        status: "fail",
        message: "No review found with that ID",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        review,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.deleteReviewWithoutVideo = async (req, res, next) => {
  try {
    const review = await ReviewWithoutVideo.findByIdAndDelete(req.params.id);

    if (!review) {
      return res.status(404).json({
        status: "fail",
        message: "No review found with that ID",
      });
    }

    res.status(200).json({
      status: "success",
      data: null,
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

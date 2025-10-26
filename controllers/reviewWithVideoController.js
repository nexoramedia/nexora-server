const ReviewWithVideo = require("../models/ReviewWithVideo");

exports.getAllReviewsWithVideo = async (req, res, next) => {
  try {
    const reviews = await ReviewWithVideo.getActiveReviews();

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

exports.createReviewWithVideo = async (req, res, next) => {
  try {
    const {
      name,
      profileImage,
      position,
      quote,
      views,
      subscribers,
      joined,
      results,
      videoUrl,
      thumbnailUrl,
    } = req.body;

    // Check if we already have 4 active reviews
    const reviewCount = await ReviewWithVideo.countDocuments({
      isActive: true,
    });
    if (reviewCount >= 4) {
      return res.status(400).json({
        status: "fail",
        message:
          "Maximum limit of 4 reviews with video reached. Please deactivate an existing review to add a new one.",
      });
    }

    const newReview = await ReviewWithVideo.create({
      name,
      profileImage,
      position,
      quote,
      views,
      subscribers,
      joined,
      results,
      videoUrl,
      thumbnailUrl,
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

exports.updateReviewWithVideo = async (req, res, next) => {
  try {
    const review = await ReviewWithVideo.findByIdAndUpdate(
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
exports.deleteReviewWithVideo = async (req, res, next) => {
  try {
    const review = await ReviewWithVideo.findByIdAndDelete(req.params.id);

    if (!review) {
      return res.status(404).json({
        status: "fail",
        message: "No review found with that ID",
      });
    }

    // Return 200 with success message instead of 204
    res.status(200).json({
      status: "success",
      message: "Review deleted successfully",
      data: null,
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

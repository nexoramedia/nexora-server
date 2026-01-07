const VideoReel = require("../models/VideoReel");

exports.getVideoReelsByCategory = async (req, res, next) => {
  try {
    const { category } = req.params;

    // Validate category
    const validCategories = [
      "youtube",
      "shorts",
      "podcasts",
      "ads-vsl",
      "introduction",
      "case-study",
    ];
    if (!validCategories.includes(category)) {
      return res.status(400).json({
        status: "fail",
        message:
          "Invalid category. Must be one of: youtube, shorts, podcasts, ads-vsl, introduction, case-study",
      });
    }

    // Build query
    let query = VideoReel.find({ category }).populate("user", "name email");

    // Optional: Add sorting
    if (req.query.sort) {
      const sortBy = req.query.sort.split(",").join(" ");
      query = query.sort(sortBy);
    } else {
      query = query.sort("-createdAt"); // default: newest first
    }

    // Execute query
    const videoReels = await query;

    res.status(200).json({
      status: "success",
      results: videoReels.length,
      data: {
        category,
        videoReels,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.getVideoReel = async (req, res, next) => {
  try {
    const videoReel = await VideoReel.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (!videoReel) {
      return res.status(404).json({
        status: "fail",
        message: "No video reel found with that ID",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        videoReel,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.createVideoReel = async (req, res, next) => {
  try {
    const { title, description, videoUrl, thumbnailUrl, tags, category } =
      req.body;

    // Validate category
    const validCategories = [
      "youtube",
      "shorts",
      "podcasts",
      "ads-vsl",
      "introduction",
      "case-study",
    ];
    if (!validCategories.includes(category)) {
      return res.status(400).json({
        status: "fail",
        message:
          "Invalid category. Must be one of: youtube, shorts, podcasts, ads-vsl, introduction, case-study",
      });
    }

    // Check category limits
    if (category === "introduction" || category === "case-study") {
      const existingVideo = await VideoReel.findOne({ category });
      if (existingVideo) {
        return res.status(400).json({
          status: "fail",
          message: `Only one video allowed for ${category} category`,
        });
      }
    } else if (category === "shorts") {
      // For shorts category, check if limit of 3 is reached
      const categoryCount = await VideoReel.countDocuments({ category });
      if (categoryCount >= 3) {
        return res.status(400).json({
          status: "fail",
          message: `Maximum 3 videos allowed for ${category} category`,
        });
      }
    } else {
      // For other main categories, check if limit of 4 is reached
      const categoryCount = await VideoReel.countDocuments({ category });
      if (categoryCount >= 4) {
        return res.status(400).json({
          status: "fail",
          message: `Maximum 4 videos allowed for ${category} category`,
        });
      }
    }

    const newVideoReel = await VideoReel.create({
      title,
      description,
      videoUrl,
      thumbnailUrl,
      category,
      tags,
      user: req.user.id,
      createdAt: Date.now(),
    });

    res.status(201).json({
      status: "success",
      data: {
        videoReel: newVideoReel,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.updateVideoReel = async (req, res, next) => {
  try {
    // If category is being updated, check limits
    if (req.body.category) {
      const videoReel = await VideoReel.findById(req.params.id);
      if (!videoReel) {
        return res.status(404).json({
          status: "fail",
          message: "No video reel found with that ID",
        });
      }

      const newCategory = req.body.category;
      const oldCategory = videoReel.category;

      // Validate category
      const validCategories = [
        "youtube",
        "shorts",
        "podcasts",
        "ads-vsl",
        "introduction",
        "case-study",
      ];
      if (!validCategories.includes(newCategory)) {
        return res.status(400).json({
          status: "fail",
          message:
            "Invalid category. Must be one of: youtube, shorts, podcasts, ads-vsl, introduction, case-study",
        });
      }

      // If category is changing, check limits for new category
      if (newCategory !== oldCategory) {
        if (newCategory === "introduction" || newCategory === "case-study") {
          const existingVideo = await VideoReel.findOne({
            category: newCategory,
          });
          if (existingVideo && existingVideo._id.toString() !== req.params.id) {
            return res.status(400).json({
              status: "fail",
              message: `Only one video allowed for ${newCategory} category`,
            });
          }
        } else if (newCategory === "shorts") {
          const categoryCount = await VideoReel.countDocuments({
            category: newCategory,
          });
          if (categoryCount >= 3) {
            return res.status(400).json({
              status: "fail",
              message: `Maximum 3 videos allowed for ${newCategory} category`,
            });
          }
        } else {
          const categoryCount = await VideoReel.countDocuments({
            category: newCategory,
          });
          if (categoryCount >= 4) {
            return res.status(400).json({
              status: "fail",
              message: `Maximum 4 videos allowed for ${newCategory} category`,
            });
          }
        }
      }
    }

    const updatedVideoReel = await VideoReel.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedVideoReel) {
      return res.status(404).json({
        status: "fail",
        message: "No video reel found with that ID",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        videoReel: updatedVideoReel,
      },
    });
  } catch (err) {
    res.status(400).json({
      status: "fail",
      message: err.message,
    });
  }
};

exports.deleteVideoReel = async (req, res, next) => {
  try {
    const videoReel = await VideoReel.findByIdAndDelete(req.params.id);

    if (!videoReel) {
      return res.status(404).json({
        status: "fail",
        message: "No video reel found with that ID",
      });
    }

    res.status(204).json({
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

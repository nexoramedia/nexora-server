const FAQ = require("../models/Faqs");
const AppError = require("../utils/appError");

// @desc    Create a new FAQ
// @route   POST /api/v1/faqs
// @access  Private/Admin
exports.createFAQ = async (req, res, next) => {
  try {
    const { question, answer } = req.body;

    // Check if we already have 6 FAQs
    const faqCount = await FAQ.countDocuments();
    if (faqCount >= 6) {
      return next(
        new AppError(
          "Maximum limit of 6 FAQs reached. Please delete an existing FAQ to add a new one.",
          400
        )
      );
    }

    // Check for duplicate question
    const existingFAQ = await FAQ.findOne({ question });
    if (existingFAQ) {
      return next(new AppError("FAQ with this question already exists", 400));
    }

    // Create FAQ
    const faq = await FAQ.create({
      question,
      answer,
    });

    res.status(201).json({
      status: "success",
      data: {
        faq,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all FAQs (limited to 6)
// @route   GET /api/v1/faqs
// @access  Public
exports.getAllFAQs = async (req, res, next) => {
  try {
    const faqs = await FAQ.getAllFAQs();

    res.status(200).json({
      status: "success",
      results: faqs.length,
      data: {
        faqs,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single FAQ by ID
// @route   GET /api/v1/faqs/:id
// @access  Public
exports.getFAQ = async (req, res, next) => {
  try {
    const faq = await FAQ.findById(req.params.id);

    if (!faq) {
      return next(new AppError("No FAQ found with that ID", 404));
    }

    res.status(200).json({
      status: "success",
      data: {
        faq,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update FAQ
// @route   PATCH /api/v1/faqs/:id
// @access  Private/Admin
exports.updateFAQ = async (req, res, next) => {
  try {
    const { question, answer } = req.body;

    // Find FAQ
    const faq = await FAQ.findById(req.params.id);
    if (!faq) {
      return next(new AppError("No FAQ found with that ID", 404));
    }

    // Check for duplicate question if question is being updated
    if (question && question !== faq.question) {
      const existingFAQ = await FAQ.findOne({ question });
      if (existingFAQ) {
        return next(new AppError("FAQ with this question already exists", 400));
      }
    }

    // Update fields
    if (question) faq.question = question;
    if (answer) faq.answer = answer;

    // Save
    await faq.save();

    res.status(200).json({
      status: "success",
      data: {
        faq,
      },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete FAQ
// @route   DELETE /api/v1/faqs/:id
// @access  Private/Admin
exports.deleteFAQ = async (req, res, next) => {
  try {
    const faq = await FAQ.findByIdAndDelete(req.params.id);

    if (!faq) {
      return next(new AppError("No FAQ found with that ID", 404));
    }

    res.status(200).json({
      status: "success",
      data: null,
    });
  } catch (err) {
    next(err);
  }
};

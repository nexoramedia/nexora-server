const express = require("express");
const reviewWithVideoController = require("../controllers/reviewWithVideoController");
const authController = require("../controllers/authController");

const router = express.Router();

// Public routes
router.get("/", reviewWithVideoController.getAllReviewsWithVideo);

// Protected routes
router.use(authController.protect);
router.use(authController.restrictTo("admin"));

router.post("/", reviewWithVideoController.createReviewWithVideo);
router.patch("/:id", reviewWithVideoController.updateReviewWithVideo);
router.delete("/:id", reviewWithVideoController.deleteReviewWithVideo);

module.exports = router;

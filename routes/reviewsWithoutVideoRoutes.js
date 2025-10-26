const express = require("express");
const reviewWithoutVideoController = require("../controllers/reviewWithoutVideoController");
const authController = require("../controllers/authController");

const router = express.Router();

// Public routes
router.get("/", reviewWithoutVideoController.getAllReviewsWithoutVideo);

// Protected routes
router.use(authController.protect);
router.use(authController.restrictTo("admin"));

router.post("/", reviewWithoutVideoController.createReviewWithoutVideo);
router.patch("/:id", reviewWithoutVideoController.updateReviewWithoutVideo);
router.delete("/:id", reviewWithoutVideoController.deleteReviewWithoutVideo);

module.exports = router;

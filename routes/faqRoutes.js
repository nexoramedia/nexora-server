const express = require("express");
const faqController = require("../controllers/faqController");
const authController = require("../controllers/authController");

const router = express.Router();

// Public routes
router.get("/", faqController.getAllFAQs);
router.get("/:id", faqController.getFAQ);

// Protected admin routes
router.use(authController.protect);
router.use(authController.restrictTo("admin"));

router.post("/", faqController.createFAQ);
router.patch("/:id", faqController.updateFAQ);
router.delete("/:id", faqController.deleteFAQ);

module.exports = router;

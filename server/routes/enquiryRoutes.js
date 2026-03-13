import express from "express";
import { submitEnquiry, getEnquiries } from "../controllers/enquiryController.js";
import protect from "../middleware/authMiddleware.js";
import { body, validationResult } from "express-validator";

const router = express.Router();

// Validation middleware
const validateEnquiry = [
    body("fullName").trim().notEmpty().withMessage("Full name is required"),
    body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("phone").trim().notEmpty().withMessage("Phone number is required"),
    body("enquiryType").trim().notEmpty().withMessage("Enquiry type is required"),
    body("message").trim().notEmpty().withMessage("Message is required"),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ message: errors.array().map(e => e.msg).join(", ") });
        }
        next();
    },
];

// Public — submit enquiry
router.post("/", validateEnquiry, submitEnquiry);

// Admin — list all enquiries
router.get("/", protect, getEnquiries);

export default router;

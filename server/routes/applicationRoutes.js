import express from "express";
import { body, validationResult } from "express-validator";
import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { validateApplication } from "../middleware/validationMiddleware.js";
import {
    applyToJob,
    getApplications,
    downloadResume,
    deleteApplication,
    updateApplicationStatus,
    submitEnquiry,
} from "../controllers/applicationController.js";

const router = express.Router();

// Candidate applies to a job (public) — upload first, then validate
router.post("/", upload.single("resume"), validateApplication, applyToJob);

// Contact form enquiry (public — no file upload)
const validateEnquiry = [
    body("fullName").trim().notEmpty().withMessage("Full name is required"),
    body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("phone").trim().notEmpty().withMessage("Phone number is required"),
    body("enquiryType").trim().notEmpty().withMessage("Enquiry type is required"),
    body("message").trim().notEmpty().withMessage("Message is required"),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) return res.status(400).json({ message: errors.array().map(e => e.msg).join(", ") });
        next();
    },
];
router.post("/enquiry", validateEnquiry, submitEnquiry);

// Admin views applications
router.get("/", protect, getApplications);

// Admin download resume
router.get("/:id/resume", protect, downloadResume);

// Admin update application status
router.patch("/:id/status", protect, updateApplicationStatus);

// Admin delete application
router.delete("/:id", protect, deleteApplication);

export default router;
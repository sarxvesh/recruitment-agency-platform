import { body, validationResult } from "express-validator";

// Helper: runs validation and returns errors if any
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: errors.array().map((e) => e.msg).join(", "),
        });
    }
    next();
};

// Login validation
export const validateLogin = [
    body("email")
        .isEmail().withMessage("Valid email is required")
        .normalizeEmail(),
    body("password")
        .notEmpty().withMessage("Password is required"),
    validate,
];

// Job creation / update validation
export const validateJob = [
    body("title")
        .trim().notEmpty().withMessage("Job title is required"),
    body("department")
        .trim().notEmpty().withMessage("Department is required"),
    body("location")
        .trim().notEmpty().withMessage("Location is required"),
    body("experienceRequired")
        .trim().notEmpty().withMessage("Experience requirement is required"),
    validate,
];

// Application submission validation
export const validateApplication = [
    body("jobId")
        .notEmpty().withMessage("Job ID is required"),
    body("fullName")
        .trim().notEmpty().withMessage("Full name is required")
        .isLength({ min: 2, max: 100 }).withMessage("Name must be 2-100 characters"),
    body("email")
        .isEmail().withMessage("Valid email is required")
        .normalizeEmail(),
    body("phone")
        .trim().notEmpty().withMessage("Phone number is required"),
    validate,
];

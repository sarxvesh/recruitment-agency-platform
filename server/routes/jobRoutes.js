import express from "express";
import protect from "../middleware/authMiddleware.js";
import { validateJob } from "../middleware/validationMiddleware.js";
import {
    createJob,
    getJobs,
    getJobById,
    getAllJobsAdmin,
    updateJob,
    deleteJob,
    toggleJobStatus,
} from "../controllers/jobController.js";

const router = express.Router();

// Public routes
router.get("/", getJobs);
router.get("/admin/all", protect, getAllJobsAdmin);
router.get("/:id", getJobById);

// Admin routes
router.post("/", protect, validateJob, createJob);
router.put("/:id", protect, validateJob, updateJob);
router.patch("/:id/status", protect, toggleJobStatus);
router.delete("/:id", protect, deleteJob);

export default router;
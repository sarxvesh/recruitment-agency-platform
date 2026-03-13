import Application from "../models/Application.js";
import Job from "../models/Job.js";
import path from "path";
import fs from "fs"

// Submit contact enquiry (public — no file upload)
export const submitEnquiry = async (req, res) => {
  try {
    const { fullName, company, email, phone, enquiryType, message } = req.body;

    await Application.create({
      type: "enquiry",
      fullName,
      company,
      email,
      phone,
      enquiryType,
      message,
    });

    res.status(201).json({ message: "Enquiry submitted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Candidate applies to job
export const applyToJob = async (req, res) => {
  try {
    const { jobId, fullName, email, phone, industry, experience, location } =
      req.body;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    const application = await Application.create({
      jobId,
      fullName,
      email,
      phone,
      industry,
      experience,
      location,
      resumePath: req.file.path,
    });

    res.status(201).json({ message: "Application submitted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: View applications
export const getApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("jobId", "title")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const downloadResume = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    if (!application.resumePath) {
      return res.status(404).json({ message: "No resume attached to this application" });
    }

    const filePath = path.join(
      process.cwd(),
      "uploads",
      path.basename(application.resumePath)
    );

    // ✅ Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: "File not found on server" });
    }

    res.download(filePath);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteApplication = async (req, res) => {
  console.log(`[DELETE] Request for Application ID: ${req.params.id}`);
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      console.log(`[DELETE] Application not found!`);
      return res.status(404).json({ message: "Application not found" });
    }

    if (application.resumePath) {
      const filePath = path.join(
        process.cwd(),
        "uploads",
        path.basename(application.resumePath)
      );

      console.log(`[DELETE] Attempting to process file: ${filePath}`);
      // Delete file if exists
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        console.log(`[DELETE] Unlinked file successfully.`);
      } else {
        console.log(`[DELETE] File did not exist on disk.`);
      }
    } else {
      console.log(`[DELETE] No resume path found for this application.`);
    }

    await application.deleteOne();
    console.log(`[DELETE] Database doc deleted successfully.`);

    res.json({ message: "Application and resume deleted successfully" });
  } catch (error) {
    console.error(`[DELETE] Fatal error:`, error);
    res.status(500).json({ message: error.message });
  }
};

// Admin: Update application status
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["new", "reviewed", "shortlisted", "rejected"];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ message: `Status must be one of: ${validStatuses.join(", ")}` });
    }

    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    application.status = status;
    await application.save();

    res.json({ message: "Status updated", application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
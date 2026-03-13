import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    // "application" = job application, "enquiry" = contact form enquiry
    type: {
      type: String,
      enum: ["application", "enquiry"],
      default: "application",
    },
    // Job application fields
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: function () { return this.type === "application"; },
    },
    resumePath: {
      type: String,
      required: function () { return this.type === "application"; },
    },
    industry: { type: String },
    experience: { type: String },
    location: { type: String },

    // Enquiry-specific fields
    company: { type: String, trim: true },
    enquiryType: { type: String, trim: true },
    message: { type: String, trim: true },

    // Shared fields
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    status: {
      type: String,
      enum: ["new", "reviewed", "shortlisted", "rejected", "read", "replied"],
      default: "new",
    },
  },
  { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);

export default Application;
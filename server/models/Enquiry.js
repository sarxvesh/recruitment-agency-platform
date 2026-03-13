import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
    {
        fullName: { type: String, required: true, trim: true },
        company: { type: String, trim: true, default: "" },
        email: { type: String, required: true, trim: true, lowercase: true },
        phone: { type: String, required: true, trim: true },
        enquiryType: { type: String, required: true, trim: true },
        message: { type: String, required: true, trim: true },
        status: {
            type: String,
            enum: ["new", "read", "replied"],
            default: "new",
        },
    },
    { timestamps: true }
);

export default mongoose.model("Enquiry", enquirySchema);

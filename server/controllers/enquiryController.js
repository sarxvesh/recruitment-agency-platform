import Enquiry from "../models/Enquiry.js";

// Submit enquiry (public)
export const submitEnquiry = async (req, res) => {
    try {
        const { fullName, company, email, phone, enquiryType, message } = req.body;

        const enquiry = await Enquiry.create({
            fullName,
            company,
            email,
            phone,
            enquiryType,
            message,
        });

        res.status(201).json({ message: "Enquiry submitted successfully", id: enquiry._id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all enquiries (admin)
export const getEnquiries = async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({ createdAt: -1 });
        res.json(enquiries);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

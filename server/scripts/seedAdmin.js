import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");

        const name = process.env.ADMIN_NAME || "SSM Admin";
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!email || !password) {
            console.error("Error: Set ADMIN_EMAIL and ADMIN_PASSWORD in your .env file");
            process.exit(1);
        }

        const existing = await Admin.findOne({ email });
        if (existing) {
            console.log(`Admin already exists with email: ${email}`);
            process.exit(0);
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await Admin.create({
            name,
            email,
            password: hashedPassword,
            role: "superadmin",
        });

        console.log(`Admin account created successfully!`);
        console.log(`  Email: ${email}`);
        console.log(`  Role: superadmin`);
        console.log(`\nYou can now login at /admin/login`);

        process.exit(0);
    } catch (error) {
        console.error("Seed failed:", error.message);
        process.exit(1);
    }
};

seedAdmin();

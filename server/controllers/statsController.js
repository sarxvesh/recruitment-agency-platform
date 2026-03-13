import Application from "../models/Application.js";
import Job from "../models/Job.js";

// GET /api/admin/stats — dashboard statistics
export const getStats = async (req, res) => {
    try {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const [
            activeJobs,
            closedJobs,
            totalApplications,
            recentApplications,
            statusBreakdown,
        ] = await Promise.all([
            Job.countDocuments({ status: "active" }),
            Job.countDocuments({ status: "closed" }),
            Application.countDocuments(),
            Application.countDocuments({ createdAt: { $gte: sevenDaysAgo } }),
            Application.aggregate([
                { $group: { _id: "$status", count: { $sum: 1 } } },
            ]),
        ]);

        // Convert aggregate result to object
        const byStatus = {};
        for (const item of statusBreakdown) {
            byStatus[item._id] = item.count;
        }

        res.json({
            jobs: { active: activeJobs, closed: closedJobs, total: activeJobs + closedJobs },
            applications: {
                total: totalApplications,
                recent7Days: recentApplications,
                byStatus: {
                    new: byStatus.new || 0,
                    reviewed: byStatus.reviewed || 0,
                    shortlisted: byStatus.shortlisted || 0,
                    rejected: byStatus.rejected || 0,
                },
            },
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

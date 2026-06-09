import exhibitorModel from "../Model/exhibitor.model.js";

// CREATE (AUTO PENDING)
export const createexhibitor = async (req, res) => {
    try {
        const { companyname, description, products, image, contactinfo, user } = req.body;

        const exist = await exhibitorModel.findOne({ companyname });

        if (exist) {
            return res.status(400).json({ message: "Company already registered" });
        }

        const exhibitor = await exhibitorModel.create({
            user,
            companyname,
            description,
            products,
            image,
            contactinfo,
            status: "pending"
        });

        res.status(201).json({
            success: true,
            message: "Request sent for approval",
            exhibitor
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL (IMPORTANT FOR DASHBOARD)
export const getexhibitor = async (req, res) => {
    try {
        const data = await exhibitorModel.find();

        res.status(200).json({
            success: true,
            data
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ONLY PENDING (optional)
export const getPendingExhibitors = async (req, res) => {
    try {
        const data = await exhibitorModel.find({ status: "pending" });

        res.status(200).json({
            success: true,
            data
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// APPROVE / REJECT (MAIN FIX 🔥)
export const updateStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["pending", "approved", "rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const updated = await exhibitorModel.findByIdAndUpdate(
            id,
            { status },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Not found" });
        }

        res.status(200).json({
            success: true,
            message: "Status updated",
            data: updated
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE
export const deleteexhibitor = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await exhibitorModel.findByIdAndDelete(id);

        if (!deleted) {
            return res.status(404).json({ message: "Not found" });
        }

        res.status(200).json({
            success: true,
            message: "Deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
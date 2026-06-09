import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

// CREATE EVENT
router.post("/create", async (req, res) => {
    try {
        const { title, description, date, location, organizer } = req.body;

        const newEvent = new Event({
            title,
            description,
            date,
            location,
            organizer
        });

        await newEvent.save();

        res.status(201).json({
            message: "Event created successfully",
            event: newEvent
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error" });
    }
});

export default router;
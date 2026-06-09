import mongoose from "mongoose";

const speakerSchema = new mongoose.Schema({
    name: String,
    email: String,
    bio: String,
    image: String,
});

export default mongoose.model("Speaker", speakerSchema);
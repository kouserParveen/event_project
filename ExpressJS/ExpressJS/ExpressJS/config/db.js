import mongoose from "mongoose";
import userModel from "../Model/user.model.js";
import bcrypt from "bcrypt"; 

const connectdb = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/EventExhibitionDB");
    console.log("Database Connected");

    // 👇 ADMIN SEED CODE
    const admin = await userModel.findOne({ email: "admin@admin.com" });

   if (!admin) {
  const hashedPassword = await bcrypt.hash("Admin123", 10); // Password hash kiya
  await userModel.create({
    name: "Admin",
    email: "admin@admin.com",
    password: hashedPassword, // Hash save karein
    role: "admin"
  });
  console.log("Admin Created");
}
  } catch (err) {
    console.log("Error due to", err);
  }
};

export default connectdb;
import mongoose from "mongoose";


const createfeedback = mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        },

        message:String,
        rating:Number,



    }
);

export default mongoose.model("feedback",createfeedback);
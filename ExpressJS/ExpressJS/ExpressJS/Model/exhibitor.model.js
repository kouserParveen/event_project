import mongoose from "mongoose";

const createexhibitor = mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        },

        companyname:{
            type:String,
            required:true
        },

        description:{
            type:String,
            required:true
        },

        products:[String],

        image:String,
        contactinfo:String,

        status:{
            type:String,
            enum:["pending","approved","rejected"],

            default:"pending"
        },
    }
);

export default mongoose.model("exhibitor",createexhibitor);
import mongoose from "mongoose";

const usermodel = mongoose.Schema(
    {
        name:{
            type:String,
            required:true
        },

        email:{
            type:String,
            required:true,
            unique:true
        },

        password:{
            type:String,
            required:true
        },

        role:{
            type:String,
            enum:["admin","organizer","exhibitor","attendee"],
            default:"attendee"
        }
    }
)

export default mongoose.model("User",usermodel);
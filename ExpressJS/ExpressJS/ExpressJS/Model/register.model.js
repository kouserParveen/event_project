import mongoose from "mongoose";


const registermodel =  mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        },

        expo:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Expo"
        },


        sessions:[
            {
                type:mongoose.Schema.Types.ObjectId,
                ref:"session"
            }
        ],

        status:{
            type:String,
            default:"Pending"
        }
    }
);

export default mongoose.model("attendeeregisters",registermodel);
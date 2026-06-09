import mongoose, { mongo } from "mongoose";


const session = mongoose.Schema(
    {
        expo:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Expo"
        },

        title:{
            type:String,
            required:true
        },

speaker:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Speaker"
},
        topic:{
             type:String,
            required:true 
        },

        location:{
             type:String,
            required:true 
        },

        startTime:{
            type:Date,
            required:true
        },

        endTime:{
             type:Date,
            required:true
        },


    }
);

export default mongoose.model("session",session);
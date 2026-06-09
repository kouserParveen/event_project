import mongoose from "mongoose";

const expomodel = mongoose.Schema(

    {
        title:{
            type:String,
            required:true
        },

        description:{
             type:String,
            required:true
        },

        theme:{
              type:String,
            required:true
        },

        location:{
             type:String,
            required:true
        },

        startDate:{
            type:Date,
            required:true
        },

        endDate:{
            type:Date,
            required:true
        },

        


    }
);

export default mongoose.model("Expo",expomodel);
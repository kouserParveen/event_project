import mongoose from "mongoose";

const boothmodel = mongoose.Schema(
    {
        expo:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Expo"
        },

        exhibitors:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"exhibitor"
        },

        boothNumber:String,
        location:String,
        size:String,
        image:String,
        isReserved:{
            type:Boolean,
            default:false
        }




    }
);

export default mongoose.model("booth",boothmodel);
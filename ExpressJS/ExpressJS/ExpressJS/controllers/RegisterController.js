import registerModel from "../Model/register.model.js";

const attendeeregister = async(req,res)=>{
    const {user,expo,session} = req.body;

   

   const reg = await registerModel.create({
    user,
    expo,
    session
   })
    res.json({message:"Registeration Successfully Done",reg});
};


const getregisters = async(req,res)=>{
    const showregister = await registerModel.find().populate("expo","title").populate("sessions","title");
    res.json({showregister});
}

const updateregister = async(req,res)=>{
    const {id} = req.params;
    const {status} = req.body;


    const updatereg = await registerModel.findByIdAndUpdate(
        id,

        {
            $set:{
                status
            }
        }
    );

    res.json({message:"Status Approved Successfully",updatereg});
}


export {attendeeregister,getregisters,updateregister}
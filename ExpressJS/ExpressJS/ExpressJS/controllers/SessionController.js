import sessionModel from "../Model/session.model.js";

const createsession = async(req,res)=>{
    const {expo,title,speaker,topic,location,startTime,endTime} = req.body;

    const findsession = await sessionModel.findOne({title});
    if(findsession){
        return res.status(400).json({message:"This Session Is Already Created"});
    }

    const createsessions = await sessionModel.create(
        {
            expo,
            title,
            speaker,
            topic,
            location,
            startTime,
            endTime
        }
    );
    res.json({message:"Session Created Successfully",createsessions});
};

const getsession = async(req,res)=>{
    const showsession = await sessionModel.find().populate('expo').populate('speaker');
    return res.json({showsession});
}


const updatesession = async(req,res)=>{
    const {id} = req.params;
    const {title,speaker,location,startTime,endTime} = req.body;


    const updatesessions = await sessionModel.findByIdAndUpdate(
        id,
        {
            $set:{
                title,
                speaker,
                location,
                startTime,
                endTime
            }
        }
    );

    res.json({message:"Session Updated Successfully",updatesessions});


}

const deletesession = async(req,res)=>{
    const {id} = req.params;
    const deletedata = await sessionModel.findByIdAndDelete(id);
    if(!deletedata){
        res.status(400).json({message:"Data Not Found"});
    }

    res.json({message:"session deleted Successfully",deletedata});
}



export {createsession,getsession,updatesession,deletesession}
import expoModel from "../Model/expo.model.js";


const createexpo = async(req,res)=>{
const {title,description,theme,location,startDate,endDate} = req.body;

let findexpo = await expoModel.findOne({title});
if(findexpo){
return res.status(400).json({message:"This Title is Already Exists"});
}

const createexpo = await expoModel.create({
    title,
    description,
    theme,
    location,
    startDate,
    endDate,
    
});
res.json({message:"Expo Created Successfully",createexpo});



};


const getexpo = async(req,res)=>{
    const showexpo = await expoModel.find();
    return res.json({showexpo});
}


const getexpobyid = async(req,res)=>{
    const {id} = req.params;
    const expobyid = await expoModel.findById(id);
    res.json({expobyid})
}
const updateexpo = async(req,res)=>{
    const {id} = req.params;
    const {title,description,theme,location,startDate,endDate} = req.body;

const updateexpo = await expoModel.findByIdAndUpdate(
        id,
        {
            $set:{
                title,
                description,
                theme,
                location,
                startDate,
                endDate
            }
        }
    );

    res.json({message:"Expo Updated Successfully",updateexpo});


}


const deleteexpo = async(req,res)=>{
        const {id} = req.params;
        const deletedata = await expoModel.findByIdAndDelete(id);
        if(!deletedata){
            res.status(400).json({message:"Data Not Found"});
        }
    
        res.json({message:"expo deleted Successfully",deletedata});
    }


export {createexpo,getexpo,updateexpo,deleteexpo,getexpobyid}
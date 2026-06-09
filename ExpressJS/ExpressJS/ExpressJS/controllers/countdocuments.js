import expoModel from "../Model/expo.model.js"


const count = async(req,res)=>{
    const countexpo = await expoModel.countDocuments();
    return res.json({countexpo});
}

export default count
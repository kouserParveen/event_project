import feedbackModel from "../Model/feedback.model.js";


const feedback = async(req,res)=>{
    const {user,message,rating} = req.body;

    

    const feed = await feedbackModel.create({
        
      user,
      message,
      rating
    });
    res.json({message:"Thanks Your Feedback",feed});
};

const getfeedback = async(req,res)=>{
    const showfeedback = await feedbackModel.find();
    return res.json({showfeedback});
}


export {feedback,getfeedback}
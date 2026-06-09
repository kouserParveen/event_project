import userModel from "../Model/user.model.js";
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'


const createuser = async(req,res)=>{
    const {name,email,password,cpassword} = req.body;

    if(password !== cpassword){
return res.status(400).json({msg: "Password and Confirm Password do not match!"});
    }

    let finduser = await userModel.findOne({name});
    if(finduser){
        return res.status(400).json({message:"This User Already Exists"});
    }

    const saltRounds = 10;
    const hashPassword = await bcrypt.hash(password,saltRounds);

   

    const create = await userModel.create(
        {
            name,
            email,
            password:hashPassword
        }
    );

    res.json({message:"User Added Successfully",create});
};


const updateprofile = async(req,res)=>{
    const {id} = req.params;
    const {name,email,password} = req.body;

    const updateprofiles = await userModel.findByIdAndUpdate(
        id,
        {
            $set:{
                name,
                email,
                password
            }
        }
    );
    res.json({message:"Profile Updated Successfully",updateprofiles});
}


const authlogin = async(req,res)=>{
    const {email,password} = req.body;
    const findemail = await userModel.findOne({email});

    if(!findemail){
        return res.status(400).json({success:false, msg:"Email does not exist"});
    }

    const result = await bcrypt.compare(password, findemail.password);
    if(!result){
        return res.status(400).json({success:false, msg:"Password is incorrect"});
    }

    const tokendata = { _id: findemail._id, email: findemail.email };
    const token = jwt.sign(tokendata, "Abcd12345678!?", { expiresIn: "20m" });

    // ✅ Yahan changes karein: user object bhejien ya seedha role bhejien
    res.status(200).json({
        success: true,
        role: findemail.role, // Seedha role bhej rahe hain
        user: findemail, 
        token,
        msg: "Login Successfull"
    });
};



export {createuser,updateprofile,authlogin}
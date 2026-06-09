import fs from "fs";
import boothModel from "../Model/booth.model.js";


export const createbooth = async (req, res) => {
    try {
        const { expo, exhibitors, boothNumber, location, size } = req.body;

        // duplicate check
        const findbooth = await boothModel.findOne({ boothNumber });
        if (findbooth) {
            return res.status(400).json({
                message: "This booth number is already registered"
            });
        }

        let image = null;

        if (req.file) {
            image = req.file.filename; // saved file name
        }

        const booth = await boothModel.create({
            expo,
            exhibitors,
            boothNumber,
            location,
            size,
            image
        });

        res.status(201).json({
            message: "Booth Created Successfully",
            booth
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error: error.message
        });
    }
};

// 🔥 GET ALL SPEAKERS
export const showbooth = async (req, res) => {
  try {
    const getbooth = await boothModel.find().populate('expo');
    return res.json({ getbooth });
  } catch (error) {
    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// 🔥 IMAGE STREAM (IMPORTANT)
export const getBoothImage = (req, res) => {
  const imageName = req.params.imageName;

  const filePath = `uploads/${imageName}`;

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ message: "Image not found" });
  }

  const readStream = fs.createReadStream(filePath);
  readStream.pipe(res);
};



export const getboothbyid = async(req,res)=>{
  const {id} = req.params;
  const booth = await boothModel.findById(id);
  return res.json({booth});

}

 export const updatebooth = async (req, res) => {
   try {
     const { id } = req.params;
     const { boothNumber,size,location } = req.body;
 
     let updatedData = {
      boothNumber,
      size,
      location
     };
 
     // ✅ ONLY if new image uploaded
     if (req.file) {
       updatedData.image = req.file.filename;
     }
 
     const updateboth = await boothModel.findByIdAndUpdate(
       id,
       { $set: updatedData },
       { new: true }
     );
 
     res.json({
       message: "Booth Updated Successfully",
       updateboth,
     });
 
   } catch (error) {
     res.status(500).json({ message: error.message });
   }
 };

export const deletebooth = async(req,res)=>{
    const {id} = req.params;
    const deletedata = await boothModel.findByIdAndDelete(id);
    if(!deletedata){
        res.status(400).json({message:"Data Not Found"});
    }

    res.json({message:"Your booth deleted Successfully",deletedata});
}



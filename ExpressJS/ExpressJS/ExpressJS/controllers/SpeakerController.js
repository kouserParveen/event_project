import fs from "fs";
import SpeakerModel from "../Model/Speaker.model.js";

// 🔥 CREATE SPEAKER
export const createspeaker = async (req, res) => {
  try {
    const { name, email, bio } = req.body;

    // duplicate check
    const findspeaker = await SpeakerModel.findOne({ name });
    if (findspeaker) {
      return res.status(400).json({
        message: "This speaker is already registered",
      });
    }

    let image = null;

    if (req.file) {
      image = req.file.filename;
    }

    const speakers = await SpeakerModel.create({
      name,
      email,
      bio,
      image,
    });

    res.status(201).json({
      message: "Speaker Created Successfully",
      speakers,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

// 🔥 GET ALL SPEAKERS
export const showspeaker = async (req, res) => {
  try {
    const getspeaker = await SpeakerModel.find();
    return res.json({ getspeaker });
  } catch (error) {
    return res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};



// 🔥 IMAGE STREAM (IMPORTANT)
export const getSpeakerImage = (req, res) => {
  const imageName = req.params.imageName;

  const filePath = `uploads/${imageName}`;

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ message: "Image not found" });
  }

  const readStream = fs.createReadStream(filePath);
  readStream.pipe(res);
};


export const getspeakerbyid = async(req,res)=>{
  const {id} = req.params;
  const speaker = await SpeakerModel.findById(id);
  return res.json({speaker});

}
export const updatespeaker = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, bio } = req.body;

    let updatedData = {
      name,
      email,
      bio,
    };

    // ✅ ONLY if new image uploaded
    if (req.file) {
      updatedData.image = req.file.filename;
    }

    const updatespeak = await SpeakerModel.findByIdAndUpdate(
      id,
      { $set: updatedData },
      { new: true }
    );

    res.json({
      message: "Speaker Updated Successfully",
      updatespeak,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deletespeaker = async (req, res) => {
  try {
    const { id } = req.params;

    const deletespeak = await SpeakerModel.findByIdAndDelete(id);

    // ✅ check correct variable
    if (!deletespeak) {
      return res.status(404).json({
        message: "Speaker Not Found"
      });
    }

    return res.status(200).json({
      message: "Speaker deleted successfully",
      deletespeak
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
};




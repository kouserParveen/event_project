import express from "express";

import  {authlogin, createuser, updateprofile } from "../controllers/UserController.js";
import {createexpo,getexpo, updateexpo,deleteexpo, getexpobyid} from "../controllers/ExpoController.js";
import {
    createexhibitor,
    deleteexhibitor,
    getexhibitor,
    getPendingExhibitors,
    updateStatus
} from "../controllers/ExhibitorController.js";

import {createbooth,deletebooth,showbooth,getBoothImage, updatebooth, getboothbyid} from "../controllers/BoothController.js";
import {createsession, deletesession, getsession, updatesession } from "../controllers/SessionController.js";
import {attendeeregister, getregisters, updateregister } from "../controllers/RegisterController.js";
import {feedback, getfeedback } from "../controllers/FeedbackController.js";
import upload from "../middleware/upload.js";
import  {createspeaker, showspeaker ,getSpeakerImage, updatespeaker, getspeakerbyid, deletespeaker}  from "../controllers/SpeakerController.js";
import count from "../controllers/countdocuments.js";
const router = express.Router();

 // --------------- User API -------------- //

router.post("/createuser",createuser);
router.put("/updateprofile/:id",updateprofile);
router.post("/authlogin",authlogin);


 // --------------- Speaker API -------------- //

router.post("/createspeaker", upload.single("image"), createspeaker);
router.get("/getspeaker", showspeaker);

// 🔥 IMAGE ROUTE (IMPORTANT)
router.get("/speaker/image/:imageName", getSpeakerImage);
router.put("/updatespeaker/:id",upload.single("image"),updatespeaker);
router.get("/getspeakerbyid/:id",getspeakerbyid);
router.delete("/deletespeaker/:id",deletespeaker)

// --------------- expo API --------------- //
router.post("/createexpo",createexpo);
router.get("/showexpo",getexpo);
router.get("/getexpobyid/:id",getexpobyid)
router.put("/updateexpo/:id",updateexpo);
router.delete("/deleteexpo/:id",deleteexpo);


/* ================= EXHIBITOR ================= */
// CREATE
router.post("/createexhibitor", createexhibitor);

// GET ALL
router.get("/showexhibitor", getexhibitor);

// GET PENDING
router.get("/exhibitor/pending", getPendingExhibitors);

// UPDATE STATUS
router.put("/exhibitor/status/:id", updateStatus);

// DELETE (FIX DUPLICATE REMOVED)
router.delete("/deleteexhibitor/:id", deleteexhibitor);
 // --------------- Booth API -------------- //

router.post("/createbooth",upload.single('image'),createbooth);
router.get("/showbooth",showbooth);
router.get("/getboothbyid/:id",getboothbyid);
router.get("/booth/image/:imageName", getBoothImage);

router.put("/updatebooth/:id",upload.single("image"),updatebooth);
router.delete("/deletebooth/:id",deletebooth);



 // --------------- Session API -------------- //

router.post("/createsession",createsession);
router.get("/showsession",getsession);
router.put("/updatesession/:id",updatesession);
router.delete("/deletesession/:id",deletesession);

 // --------------- Attendee Register API -------------- //

router.post("/attendee",attendeeregister);
router.get("/showregister",getregisters);
router.put("/updateregister/:id",updateregister);



 // --------------- Feedback API -------------- //

router.post("/feedback",feedback);
router.get("/showfeedback",getfeedback);


// ------------- Count Documents -------------- //

router.get("/expocount",count);


export default router


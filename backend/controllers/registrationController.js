import Registration from "../models/Registration.js";
import Event from "../models/Event.js";
import mongoose from "mongoose";

export const registerForEvent = async (req, res) => {
   let session;
   try{
   const {eventId}=req.params;
    if (!mongoose.isValidObjectId(eventId)) {
            return res.status(400).json({
                message: "Invalid event ID"
            });
    }
    session = await mongoose.startSession(); 
   

   let registration;
   await session.withTransaction(async () => {


   const updatedEvent=await Event.findOneAndUpdate(
    {
        _id:eventId,
        availableSeats:{$gt:0}
    },
    {
        $inc:{ availableSeats:-1}
    },
    {
        new:true,
        session
    }
   );
   
   if (!updatedEvent) {
    return;
   }

   const studentId=req.user._id;
   registration=new Registration({
     student:studentId,
     event:eventId
   });
   await registration.save({ session });
});
 if(registration){
   return res.status(201).json({
    message:"Successfully registered for the event",
    registration
   });
}

const eventExists = await Event.exists({ _id: eventId });

if (!eventExists) {
    return res.status(404).json({
        message: "Event not found"
    });
}

return res.status(400).json({
    message: "No seats available for this event"
});
  
 }catch (error){
    if (error.code ===11000){
        return res.status(409).json({
            message:"You have already registered for this event"
        });
    }
    return res.status(500).json({
        message:"Error registering for event",
        error: error.message
    });
 }finally{
    if(session){
    await session.endSession();
    }
 }
};


export const getMyRegistrations= async (req,res)=>{
    try{
        const registrations=await Registration.find({
            student:req.user._id
        }).populate("event");

        return res.status(200).json({
            count:registrations.length,
            registrations
        });
    } catch(error){
        return res.status(500).json({
            message:"Error fetching registrations",
            error:error.message
        });
    }
}


export const cancelRegistration = async (req,res) => {
    let session;
    try{
        const { registrationId }=req.params;
        if (!mongoose.isValidObjectId(registrationId)) {
            return res.status(400).json({
              message: "Invalid registration ID"
            });
        }
        session =await mongoose.startSession();
    
        let cancelled=false;

        await session.withTransaction(async() =>{
            const registration = await Registration.findOne({
                _id:registrationId,
                student:req.user._id
            }).session(session);

            if(!registration){
                return;
            }

            await Event.findByIdAndUpdate(
                registration.event,
                { $inc:{ availableSeats:1} },
                {session}
            );

            if (!updatedEvent) {
              throw new Error("Associated event not found");
            }

            await registration.deleteOne({session});

            cancelled= true;
        });

        if(!cancelled){
           return res.status(404).json({
              message:"Registration not found"
           });
        }

        return res.status(200).json({
            message:"Registration cancelled successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message:"Error cancelling registration",
            error:error.message
        });
    } finally {
        if(session){
        await session.endSession();
        }
    }
    
};
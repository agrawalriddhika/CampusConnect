import Event from "../models/Event.js";
import mongoose from "mongoose";
import Registration from "../models/Registration.js";

export const getAllEvents=async(req,res)=>{
    try{
        const events=await Event.find();
        res.status(200).json(events);
    }
    catch(error){
        res.status(500).json({
            message:"Error fetching events",
            error:error.message
        });
    }
};
export const getEventById=async(req,res)=>{
    try{
       
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
          return res.status(400).json({
             message: "Invalid event ID"
          });
        }
         const event=await Event.findById(req.params.id);

        if(!event){
            return res.status(404).json({
                message:"Event not found"
            });
        }
        res.status(200).json(event);
    }catch(error){
        res.status(500).json({
            message:"Error fetching event",
            error:error.message
        });
    }
};

export const createEvent= async (req,res)=>{
    try{
        const{
            title,
            description,
            date,
            venue,
            category,
            availableSeats
        }=req.body;

        const newEvent=await Event.create({
            title,
            description,
            date,
            venue,
            category,
            availableSeats
        });
        res.status(201).json({
            message:"Event created successfully",
            event:newEvent
        });
    } catch(error){
        res.status(400).json({
            message:"Error creating event",
            error:error.message
        });
    }
};

export const updateEvent=async (req,res)=> {
    try{
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
         return res.status(400).json({
            message: "Invalid event ID"
         });
        }
        const updatedEvent=await Event.findByIdAndUpdate(
           req.params.id,
           req.body,
           {
            new:true,
            runValidators:true
           }   
        );
        if(!updatedEvent){
            return res.status(404).json({
              message:"Event not found"
            });
         }
         res.status(200).json({
            message:"Event updated Successfully",
            event:updatedEvent
         });
    }catch(error){
        res.status(400).json({
            message:"Error updating event",
            error:error.message
        });
    }
};

export const deleteEvent=async (req,res)=>{
    try{
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
          return res.status(400).json({
             message: "Invalid event ID"
          });
        }
        const event = await Event.findById(req.params.id);

        if (!event) {
         return res.status(404).json({
              message: "Event not found"
          });
        }


        const existingRegistration = await Registration.findOne({
           event: req.params.id
        });

        if (existingRegistration) {
           return res.status(400).json({
              message: "Cannot delete event because students have already registered for it."
            });
        }

        const deletedEvent=await Event.findByIdAndDelete(
            req.params.id
        );
    
        res.status(200).json({
            message:"Event deleted successfully",
            event:deletedEvent
        });
    }catch(error){
        res.status(400).json({
            message:"Error deleting event",
            error:error.message
        });
    }
};
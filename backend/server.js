import express from "express";

import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();


const app=express();

app.use(express.json());

const PORT=5000;

const events = [
    {
        id: 1,
        title: "Annual Tech Fest",
        venue: "College Auditorium",
        capacity: 200
    },
    {
        id: 2,
        title: "Cultural Night",
        venue: "Main Ground",
        capacity: 300
    }
];

app.get("/",(req,res)=>{
    res.send("Welcome to CampusConnect Backend.It is Working Fine!!");
});

app.get("/api/events",(req,res)=>{
    res.status(200).json(events);
});

app.get("/api/events/:id",(req,res)=>{
    const eventId=Number(req.params.id);
    const event=events.find((e)=>e.id===eventId);
    if(!event){
        return res.status(404).json({
            meessage:"Event not found"
        });
    }
    res.status(200).json(event);
});

app.post("/api/events",(req,res)=>{
    const{title,venue,capacity}=req.body;

    if(!title||!venue||!capacity){
        return res.status(400).json({
            message:"Please provide title,venue and capacity"
        });
    }
    const newEvent={
        id:events.length+1,
        title,
        venue,
        capacity
    };
    events.push(newEvent);
    res.status(201).json({
        message:"Event created successfully",
        event:newEvent
    });
});

app.put("/api/events/:id",(req,res)=>{
    const eventId=Number(req.params.id);
    const event=events.find((e)=>e.id==eventId);
    if(!event){
        return res.status(404).json({
            message:"Event not found"
        });
    }
    const {title,venue,capacity}=req.body;
    event.title=title;
    event.venue=venue;
    event.capacity=capacity;

    res.status(200).json({
        message:"Event updated successfully",
        event:event
    });
});

app.delete("/api/events/:id",(req,res)=>{
    const eventId=Number(req.params.id);
    const eventIndex=events.findIndex((e)=>e.id==eventId);

    if(eventIndex===-1){
        return res.status(404).json({
            message:"Event not found"
        });
    }
    events.splice(eventIndex,1);
    res.status(200).json({
       message:"Event deleted Successfully"
    });
});

connectDB().then(()=>{
   app.listen(PORT,()=>{
 console.log(`Server is running on port ${PORT}`);
   });
});
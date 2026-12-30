import express from "express";

import dotenv from "dotenv";
import connectDB from "./config/db.js";

import eventRoutes from "./routes/eventRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import registrationRoutes from "./routes/registrationRoutes.js";

dotenv.config();


const app=express();

app.use(express.json());
app.use("/api/events",eventRoutes);
app.use("/api/auth",authRoutes);
app.use("/api/registrations",registrationRoutes);
const PORT=5000;


app.get("/",(req,res)=>{
    res.send("Welcome to CampusConnect Backend.It is Working Fine!!");
});


connectDB().then(()=>{
   app.listen(PORT,()=>{
     console.log(`Server is running on port ${PORT}`);
   });
})
.catch((error) => {
        console.error("Failed to connect to database:", error.message);
        process.exit(1);
 });
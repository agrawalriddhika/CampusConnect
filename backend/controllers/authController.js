import User from "../models/User.js";
import bcrypt from "bcrypt";

export const registerUser =async (req,res) =>{
    try{
        const {name,email,password}=req.body;

        if(!name||!email||!password){
            return res.status(400).json({
                message:"Please provide name,email amd password"
            });
        }
        if(password.length<6){
            return res.status(400).json({
                message:"Password must be at least 6 characters long"
            });
        }

        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(409).json({
                message:"User already exixts"
            });
        }
        const hashedPassword=await bcrypt.hash(password,10);

        const newUser=await User.create({
            name,
            email,
            password:hashedPassword
        });

        res.status(201).json({
            message:"User registered successfully",
            user:{
                id:newUser._id,
                name:newUser.name,
                email:newUser.email,
                role:newUser.role
            }
        });

    }catch(error){
        res.status(500).json({
            message:"Error reistering user",
            error:error.message
        });
    }
};
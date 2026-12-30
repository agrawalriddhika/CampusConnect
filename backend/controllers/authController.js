import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser =async (req,res) =>{
    try{
        const {name,password}=req.body;
        const email = typeof req.body.email === "string"
          ? req.body.email.trim().toLowerCase()
          : "";

        if( typeof name !== "string" ||
            !name.trim() ||
            !email ||
            typeof password !== "string" ||
            !password
           ) {
            return res.status(400).json({
                message: "Please provide valid name, email and password"
            });
        }
        if(typeof password !== "string" || password.trim().length < 6){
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
          if (error.code === 11000) {
           return res.status(409).json({
            message: "User already exists"
           });
          }

          return res.status(500).json({
           message: "Error registering user"
          });
        }
};

export const loginUser= async (req,res) => {
    try{
        const {password}=req.body;
        const email = typeof req.body.email === "string"
           ? req.body.email.trim().toLowerCase()
           : "";
        if (!email || typeof password !== "string" || !password) {
           return res.status(400).json({
             message: "Invalid email or password"
            });
        }

        const user=await User.findOne({email});
        if(!user){
            return res.status(401).json({
                message:"Invalid email or password"
            });
        }

        const isPasswordCorrect=await bcrypt.compare(
            password,
            user.password
        );
        if(!isPasswordCorrect){
            return res.status(401).json({
                message:"Please provide email and password"
            });
        }
        if (!process.env.JWT_SECRET) {
          return res.status(500).json({
             message: "Server configuration error"
          });
        }
        const token =jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        );
        res.status(200).json({
            message:"Login successful",
            token,
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
        });

    } catch (error){
        res.status(500).json({
            message:"Error logging in",
            error:error.message
        });
    }
};
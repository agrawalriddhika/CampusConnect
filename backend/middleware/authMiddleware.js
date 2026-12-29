import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req,res,next) =>{
    try{
        const token=req.headers.authorization?.split(" ")[1];

        if(!token){
            return res.status(401).json({
                message:"Access denied.No taken provided."
            });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user =await User.findById(decoded.id).select("-password");
        if(!user){
            return res.status(401).json({
                message:"User no longer exists"
            });
        }
        req.user = user;

        next();

        } catch (error) {
           return res.status(401).json({
               message: "Invalid or expired token"
        });;

    }
};

export const adminOnly = (req,res,next)=>{
    if(req.user.role!=="admin"){
        return res.status(403).json({
            message:"Access denied.Admins only."
        });
    }

    next();
};

export const studentOnly = (req,res,next)=>{
    if(req.user.role!=="student"){
        return res.status(403).json({
            message:"Only students can register for events."
        });

    }
    next();
}
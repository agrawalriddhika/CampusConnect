import mongoose from "moongose";

const eventSchema=new mongoose.Schema(
    {
       title:{
         type: String,
         required:true,
         trim:true
       },
       description:{
        type:String,
        required:true
       },
       date:{
        type:Date,
        required:true
       },
       venue:{
        type:String,
        required:true
       },
       category:{
        type:String,
        required:true
       },
       availableSeats:{
        type:Number,
        required:true,
        min:0
       }
    },
    {
        timestamps:true
    }
);

const Event=mongoose.model("Event",eventSchema);
export default Event;
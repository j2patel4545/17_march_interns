import mongoose from "mongoose";

const TodoSchema =new mongoose.Schema({
    Title:{type:String,required:true},
    Description:{type:String,required:true},
    is_Complited:{type:Boolean,required:true ,default:false}
})

export default mongoose.model("Todo",TodoSchema)

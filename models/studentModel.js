const mongoose=require("mongoose")

const studentModel=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
         type:String,
        required:true,
        trim:true,
        unique:true
    },
    mobile:{
        type:String,
        required:true,
        unique:true
    },
    age:{
        type:Number,

    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        unique:true
    }
},{
    timestamps:true
})

const Student=mongoose.model("Student",studentModel)
module.exports=Student
const mongoose=require("mongoose")

const userModel=new mongoose.Schema({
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
    password:{
        type:String,
        required:true,
        select:false
    },
    role:{
        type:String,
        enum:["admin","student"],
        default:"student"
    }
},{
    timestamps:true
})

const User=mongoose.model("User",userModel)
module.exports=User
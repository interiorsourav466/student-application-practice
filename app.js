const express=require("express")

const studentRouter = require("./routes/studentRoute")
const authRouter=require("./routes/authRoute")
const cors=require("cors")
const app=express()



app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use("/api/auth",authRouter)
app.use("/api/students",studentRouter)

app.get("/",(req,res)=>{
  res.status(200).json({
    success:true,
    msg:"Api successfully running"
  })
})

module.exports=app


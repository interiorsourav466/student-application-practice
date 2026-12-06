const app = require("./app")
const connectDB = require("./config/connection")

require("dotenv").config()

const PORT=process.env.PORT || 8001

const startServer=async()=>{
    try{
        await connectDB()

        app.listen(PORT,()=>{
            console.log(`Server started port ${PORT}`);
            
        })
    }catch(error){
       console.log("Server started failed",error.message);
       process.exit(1)
       
    }
}
startServer()
import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"
import userRouter from "./routes/userRoute.js"
import  'dotenv/config'
import cartRouter from "./routes/cartRoute.js"
import orderRouter from "./routes/orderRoute.js"
//app config
const app=express()
const port=4000

//middleware
app.use(express.json())//when ever the request are comin from frontend to backend they come here
app.use(cors())//we can access the frontend from any backend

// start server after DB connects
async function start(){
  try{
    await connectDB();
    console.log("DB Connected (verified)")

    //api endpoints
    app.use("/api/food",foodRouter)
    app.use("/images",express.static('uploads'))
    app.use("/api/user",userRouter)
    app.use("/api/cart",cartRouter)
    app.use("/api/order",orderRouter)

    app.get("/",(req,res)=>{
         res.send("API Working")
    })

    app.listen(port,()=>{
        console.log(`Server Started on http://localhost:${port}`)
    })
  } catch(err){
    console.error("Failed to start server:", err?.message || err)
    process.exit(1)
  }
}

start()


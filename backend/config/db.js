import mongoose from "mongoose";

export const connectDB = async () =>{
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/food-del';
    await mongoose.connect(mongoUri).then(()=>console.log("DB Connected"));

}
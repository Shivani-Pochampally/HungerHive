import mongoose from "mongoose";

export const connectDB=async()=>
{
    await mongoose.connect('mongodb+srv://nikshitha:123nikshitha@cluster0.gysiuon.mongodb.net/food-del').then(()=>console.log('DB Connected'))
}
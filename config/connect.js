import mongoose from 'mongoose';
import express from 'express';
const app = express();
const port = process.env.PORT || 10000

const connectDB = async ( req, res )=> {
    try {
        const connect = await mongoose.connect(process.env.MONGO_DB);
        console.log("MongoDB connected successfully");
    }catch (err){
        console.error(err);
    }
}
export default connectDB;
import mongoose from "mongoose";
import dotenv from 'dotenv'

dotenv.config();

export const DbConnection = async () => {
    try {
        await mongoose.connect("mongodb+srv://j2patel4545:32193219j@cluster0.oe8uz52.mongodb.net/oneoneone");
        console.log("connected Succesfully ...!");


    } catch (error) {
        console.log("Connection DB Failed.");

    }
}
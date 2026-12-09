import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

async function connectdb(){
    try{
        await mongoose.connect(process.env.dbUrl);
        console.log("Database Connected");
    }
    catch(error){
        console.log(error.message);
    }
}

export default connectdb;
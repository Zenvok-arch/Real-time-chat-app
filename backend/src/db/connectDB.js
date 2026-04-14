import mongoose from "mongoose";
import config from "../config/config.js";

const connnectDB = async ()=>{
 await mongoose.connect(config.MONGO_URI)  ;
 console.log(
    "connect to db"
 )
}

export default connnectDB;
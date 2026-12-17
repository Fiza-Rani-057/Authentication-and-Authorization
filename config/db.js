 import mongoose from "mongoose";
const connectionDb = async()=>{
   try{
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Database Connected Successfully");
   }
   catch(error){
    console.log(error.message);
    process.exit(1)
   }
   
 }
 export default connectionDb;
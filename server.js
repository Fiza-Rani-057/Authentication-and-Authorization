import router from "./routers/authRoutes.js";
import express from "express";
import connectionDb from "./config/db.js";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();
const app = express();
// Middleware 
app.use(express.json());
app.use(cookieParser());
app.use("/auth", router);

// server start 
const startServer = async()=>{
    await connectionDb();
    app.listen(5000, ()=>{
        console.log("Server is runnig successfully");
    });
}
startServer();
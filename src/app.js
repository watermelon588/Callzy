import express, { urlencoded } from "express" ;
import { createServer } from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors" ;
import dotenv from "dotenv";
import connectToSocket from "./controlers/socketManager.js";
import userRoutes from "./routes/users.routes.js";

dotenv.config();
const PORT = (process.env.PORT || 8000);
const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.use(cors());
app.use(express.json({limit:"40kb"}));  
app.use(express.urlencoded({limit:"40kb" , extended: true}));

app.use("/api/v1/users" , userRoutes);

const start = async()=>{
    const connectionDB = await mongoose.connect(process.env.MONGO_URI)
    console.log(`MONGO connected to HOST : ${connectionDB.connection.host}`);
    server.listen(PORT,()=>{
    console.log(`LISTENING ON PORT : ${PORT}`);
    })

};

start();

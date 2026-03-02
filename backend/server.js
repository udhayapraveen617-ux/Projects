import express from 'express';  
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';
import cors from 'cors';
import router from './Router/user.routes.js';
dns.setServers(['1.1.1.1','8.8.8.8']);

const app = express();
app.use(express.json());
app.use(cors());


dotenv.config();  
app.use("/api",router)

//db connection
mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log("Connected to the database");  
})
.catch((err) => {
    console.log("Database connection error:", err);
});

//start the server
 app.listen(process.env.PORT, () => {
        console.log(`Server is running on ${process.env.PORT}`);
    });
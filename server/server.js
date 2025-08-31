import express from "express"
import mongoose from "mongoose";
import 'dotenv/config'
import { connectDB } from "./lib/db.js";

const app = express();

connectDB();

const PORT = 3000;

app.listen(PORT, () => {
    console.log('listening on port -->' + PORT);
    
})
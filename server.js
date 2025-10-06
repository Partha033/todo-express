import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import todoRouter from './routes/TodoRouter.js';
dotenv.config();

const app = express();
app.use(cors());
app.use('/', todoRouter);
app.use(express.json());
const port = process.env.PORT || 3000;


app.listen(port, ()=> {
    console.log(`Server running on port ${port}`);

    mongoose.connect(process.env.MONGODB_URL || 'mongodb://localhost:27017/todos')
    .then(()=>{
    console.log("Connected to Database");
    })
    .catch((err)=> {
    console.error(err.message);
    process.exit(1);
    })
})


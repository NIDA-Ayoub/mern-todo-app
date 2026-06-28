import express from 'express'
import dotenv from 'dotenv'
import connectdb from './config/db.js';
import todoRoutes from "./routes/todo.routes.js"
dotenv.config();
const PORT= process.env.PORT || 5000
const app = express();

app.use(express.json());

app.use("/api/todos",todoRoutes);

connectdb();

app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);
    
});
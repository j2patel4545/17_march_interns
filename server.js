import express from 'express'
import {DbConnection} from './config/Db.js'
import dontenv from 'dotenv'
import Todo from './routes/TodoRouter.js'

dontenv.config();

const app = express();



const PORT =8877;


DbConnection();

app.get("/",(req,res)=>{
    res.send("hello shailee")
});

app.use(express.json());

app.use("/api/todo",Todo);

app.listen(PORT,()=>{
    console.log(`server is running on port : http://localhost:${PORT}`);
    
})
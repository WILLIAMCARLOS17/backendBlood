import mongoose from 'mongoose';
import express from 'express';
import cors from "cors"
import dotenv from "dotenv"
import authroute from "./src/routes/auth.route.js";

dotenv.config();

const app = express();
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors({origin:"*"}))
const port =4000

const conn = mongoose.connect(process.env.MONGODB_URL)

if(conn){
    console.log("connexion reussi");
}
else{
    console.log("erreur de connexion a la base de donnees")
}

app.get("/",(req,res )=>{
    return res.send(`<center> 
        <h1 style="color:blue;">HEmoLife est lancer!! </h1> </center>`);
});

app.use("/api/auth",authroute);

app.listen(process.env.PORT??port,()=>{
console.log(`sever is running on port ${process.env.PORT??port}`);
});


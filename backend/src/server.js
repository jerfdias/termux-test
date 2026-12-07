
import express from "express";
import cors from "cors";

const app=express();
const PORT=3000;
app.use(cors());
app.use(express.json());

 
app.get("/",(req,res)=>{

res.send("o servidor esta repondendo");


});


app.listen(PORT,()=>{

console.log(`o servidor esta rodando na porta" ${PORT}`);
});



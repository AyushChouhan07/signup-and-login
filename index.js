const express=require("express");
const app=express();

require('dotenv').config();
const PORT=process.env.PORT || 5000;

app.use(express.json());

const connect=require("./config/db");
connect();

//route and mount import
const userrt =require("./routes/userrt");
app.use("/api/v1",userrt);

//activate
app.listen(PORT,(req,res)=>{
    console.log("db connection started at 4000");
});
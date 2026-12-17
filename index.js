const express=require("express");
const app=express();

require('dotenv').config();
const PORT=process.env.PORT || 5000;

//cookie paeser i and initialize for use to fetch cookie
const cookieParser = require("cookie-parser");
app.use(cookieParser());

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
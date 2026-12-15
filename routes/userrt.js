const express=require('express');
const router=express.Router();

const{login,signup}=require("../controller/Auth");
const{isAdmin,isStudent,Authen_}=require("../middleware/auth");

router.post("/login",login);
router.post("/signup",signup);

//testing protected route for single middleware
router.get("/test",Authen_ , (req,res)=>{
    res.status(200).json({
        success:true,
        message:"welcome to the protected route for teste"
    });
});

//protected routes
router.get("/admin",Authen_ , isAdmin, (req,res)=>{
    res.status(200).json({
        success:true,
        message:"welcome to protected route for admin"
    })
});

router.get("/student",Authen_ , isStudent, (req,res)=>{
    res.status(200).json({
        success:true,
        message:"welcome to protected route for student"
    })
});

module.exports=router;

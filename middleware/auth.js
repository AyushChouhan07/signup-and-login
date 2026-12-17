 const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.Authen_=(req,res,next)=>{
      try{
        //extract jwt token
        //hum cookies se bhi token le sakte hai or 
        // hum header se bho token la sakte hai or req ki body 
        // se bhi token le sakte hai
        console.log("cookies",req.cookies.token);
        console.log("body",req.body?.token);
        console.log("headers",req.header("Authorization"));
          const token=req.body?.token || req.cookies.token || req.headers.authorization.split(" ")[1];
          // or we use req.header("Authorization").replace("Bearer ","");
          if(!token || token==undefined){
            return res.status(401).json({
                success:false,
                message:"Token is missing"
            });
        }
            //verify the token using verify method
           try{ 
             const decode=jwt.verify(token,process.env.JWT_SECRET);
             console.log(decode); //decode matlab payod hi nikala hai ek type se dhekhe to
            //req. me sore take isadmin ya isstudent me check kar sake permission allowed hai ki ni 
            // decode me role rheta isliye
             req.user=decode;
          }catch(err){
            return res.status(401).json({
                success:false,
                error:err.message,
                message:"token is invalid"
            })
          }
        
        // succes ho gyi to uski res hamne route me dal rakha hai 
        next();
       }
      catch(err){
         return res.status(500).json({
                success:false,
                error:err.message,
                message:"error while verifying the token"
            });
        
      }
}

//is student middleware after authenthication for authorization
exports.isStudent = (req,res,next)=>{
        try{
            if(req.user.role!="Student"){
                return res.status(401).json({
                        success:false,
                message:"This is a protected route for students"
                });
                }
                next();
            } catch(err){
                    return res.status(500).json({
            success:false,
            error:err.message,
            message:"User role is not matching"
        });

        }
}

// isadmin middleware after authentication for authorization
exports.isAdmin = (req,res,next)=>{
        try{
            if(req.user.role!="Admin"){
                return res.status(401).json({
                        success:false,
                message:"This is a protected route for admin"
                });
                }
                next();
            } catch(err){
                    return res.status(500).json({
            success:false,
            error:err.message,
            message:"User role is not matching"
        });

        }
}
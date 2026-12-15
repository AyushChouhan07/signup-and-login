const bcrypt=require("bcrypt");
const jwt = require("jsonwebtoken");
const User=require("../models/Usermodel");

//signup route handler
exports.signup=async (req,res)=>{
    try{
     //fetch data from body
     const {name,email,password,role} = req.body;
     //check if user already exist
       const existinguser=await User.findOne({email});
       if(existinguser){
        return res.status(400).json({
            success:false,
            message:"user already exist"
        });
       }
       //password secure
       let hashpassword;
       try{
           hashpassword=await bcrypt.hash(password,10);
           // 10 no 0f times hash hoga( paas + salt (random no))==hash fir db me final hash store hoga 
       }
       catch(err){
        return res.status(500).json({
            succes:false,
            message:"err in hassing password"
        });
       }
        // db store
       const user=await User.create({
        name,email,role,
        password: hashpassword
       })

       return res.status(200).json({
        succes:true,
        message:"User created succesfully"
       });


    }
    catch(err){
            console.error(err);
            return res.status(500).json({
                success:false,
                message:"User cannot register plz try again after some time"
            });
    }
}

//login controoler

exports.login= async(req,res)=>{
    try{
         // fetch data from req.body
    const {email,password}=req.body;
    //validation
    if(!email || !password){
       return res.status(400).json({
            success:false,
            message:"enter valid email or pass"
        })
    }
    // let bana na padega const ko agar modify karna hai to user object m nicche 
    const user=await User.findOne({email});
    //if not a register user 
      if(!user){
       return res.status(401).json({//ya 404
            sucess:true,
            message:"User not registered OR invalid email or password"
        });
      }
      //verify password and generate token
      const match=await bcrypt.compare(
                 password,
                user.password
      );
        const payload = {
            email:user.email,
          id: user._id,
          role: user.role
         };
      // if matched is true
      if(match){
        const token=jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"2h"});
        //user=user.toObject(); to convert mongoose document object ko normal java script object me convert karna ho 
       // or jisse hum token ko user me res ke sath pass kar sakte hai lekin user ko let karna hoga 
        user.token=token; //token pass in user
        user.password=undefined;
        const options={
            expires:new Date(Date.now() + 3 * 24 * 60*60*1000),
            httpOnly:true,
        }
        // cookies create in browser
        res.cookie("cookie_s",token,options).status(200).json({
            success:true,
            token,
            user,
            message:"user logged in succesfully"
        });
      }
      else{
        return res.status(401).json({
            success:false,
            mesaage:"password incorrect"
        });
     }
  }
    catch(err){
             console.error(err);
             res.status(500).json({
                success:false,
                message:"error while login plz try later"
             });
    }
   
}

const bcrypt=require("bcrypt");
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


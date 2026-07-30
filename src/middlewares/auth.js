import { User } from "../models/userSchema.js";
import asyncHandler from "../utils/asyncHandler.js";
import jwt from 'jsonwebtoken'


const verifyJwt = asyncHandler(async(req , res, next)=>{
   try {
     const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "") 

    if (!token) {
        
        return res.status(401).json({
            success:false,
            message: " unauthorized request"
        })
    }

   const decodedToken = await jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)

 const user = await User.findById(decodedToken._id)
    .select("-password -refreshToken");

  if (!user) {
     return res.status(500).json({
            success:false,
            message: " user not found"
        })

    

  }
   req.user =user;
        next();
    
   } catch (error) {

    console.log("JWT Error:", error);

    return res.status(401).json({
        success: false,
        message: error.message
    });
}

})

export{verifyJwt}
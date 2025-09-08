import jwt from "jsonwebtoken"
import User from "../models/user.model.js"
import { token } from "../lib/utils.js"

export const protectRoute = async (req, res, next)=>{
  try {
    const token = req.cookies.jwt;
    if(!token){
    return res.status(401).json( {message : 'Unauthorised- no access'})
    }

    const decode= jwt.verify(token, process.env.JWT_SECRET)

    if(!decode){
         return res.status(401).json( {message : 'Unauthorised- Invalid token'})
    }

    const user =await User.findById(decode.userId).select("-password")

    if(!user){
        return res.status(404).json({ message: 'User Not Found'});
    }
 
    req.user= user;
    next();

  }
  catch(error){
      console.error("Error in update controller", error.message);
        res.status(500).json({message:"Internal Server error"})
  }
}
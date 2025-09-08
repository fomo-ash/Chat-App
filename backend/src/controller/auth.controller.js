import express from "express"
import User from "../models/user.model.js";
import bcrypt from "bcryptjs"
import { token } from "../lib/utils.js";
export const signup = async (req,res)=>{
    
    const {fullname, email, password} = req.body;
   
    try{
      if(!fullname || !email){
         return res.status(400).json({message: "Input All details to proceed"})
      }
      if(password.length<6){
        return res.status(400).json({message: "Password must be greater than 6 letters"})
      }    

      const user= await User.findOne({email})

      if(user) return res.status(400).json({message:"User exists already"})

      const salt= await bcrypt.genSalt(15)
      const hashed= await bcrypt.hash(password,salt)

      const newUser = new User({
        fullname, email, password: hashed
      })

      if(newUser){
        token(newUser._id, res)
        await newUser.save();

        res.status(201).json({
            _id:newUser._id,
            fullname:newUser.fullname,
            email:newUser.email,
            profilePic: newUser.    ProfilePic
        })
      }
      else{
        return res.status(400).json({message:"Doesn't exist"})
       

      }
    }
    catch(error){
        console.error("Error is ", error.message)
         res.status(500).json({message:"Internal error"})
         


    }
}

export const login = async (req,res)=>{
    try{
        const {email,password}=req.body
        const user= await User.findOne({email})
        if(!user){
            res.status(400).json({message:"Invalid Credentials"})
        }

            const isPasswordCorrect= await bcrypt.compare(password, user.password)
            if(!isPasswordCorrect){
                res.status(400).json({message:"Invalid Credentials"})

            }

            res.status(200).json({
              _id: user._id,
              fullname: user.fullname,
              email:user.email,
              ProfilePic: user.ProfilePic  
            })
        
    }
    catch(error){
            console.error("Error in login controller", error.message);
            res.status(500).json({message:"Internal Server error"})
    }
}

export const logout = (req,res)=>{
    try {
        res.cookie("jwt", "", {maxAge:0})
        res.status(200).json({message:'Logged out Successfully'})
    } catch (error) {
        console.error("Error in logout controller", error.message);
        res.status(500).json({message:"Internal Server error"})
    }
}

export const update = async(req,res)=>{
    try {
        const { ProfilePic}= req.body;
        const userID= req.user_id
        if(!ProfilePic){
            return res.status(400).json( { message: "Profile pic is required"})
        }

        const upload = await cloudinary.uploader.upload(ProfilePic)
        const updateUser= await User.findByIdAndUpdate(userID, {profilePic:upload.secure_url}, {new:true})
 
        res.status(200).json(updateUser)
       
    } catch (error) {
        console.error("Error in update controller", error.message);
        res.status(500).json({message:"Internal Server error"})
    }
}

export const checkAuth = async(req,res)=>{
    try {
    res.status(200).json(req.user)
    }
    catch(error){
        console.log("Error while authenticating", error.message)
        res.status(500).json({message:"Internal server error"})
    }
}

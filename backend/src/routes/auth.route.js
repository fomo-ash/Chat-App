import express from 'express'
import { login, signup, logout, checkAuth, update  } from '../controller/auth.controller.js';
import { protectRoute } from '../middleware/auth.middlware.js';

const router=express.Router();

router.post("/sign",(req,res,next)=>{
    console.log("Sign Up route hit")
    next()
},signup)

router.post("/log",login)

router.post("/logout", logout)

router.post("/update-profile", update, protectRoute)

router.get("/check-page", protectRoute, checkAuth)

export default router;
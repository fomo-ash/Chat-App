import { getMessages, getUserForSidebar } from "../controller/message.controller.js";
import { protectRoute } from "../middleware/auth.middlware.js";
import express from "express";

const router = express.Router()

router.get("/user", protectRoute, getUserForSidebar)
router.get("./:id", protectRoute, getMessages)

router.post("/send/:id", protectRoute)

export default router;
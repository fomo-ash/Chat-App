import cloudinary from "../lib/cloudinary.js";
import Message from "../models/message.model.js";

export const getUserForSidebar = async(req,res)=>{
   try {
     const logged= req.user._id;
     const filteredUsers= await User.find({_id: { $ne: logged}}).select("-password")

     res.status(200).json(filteredUsers)
   } catch (error) {
       console.error("Error in sidebar", error.message)
       res.status(500).json({error:"Internal server error"})
   }
}

export const getMessages= async(req,res)=>{
    try {
        const { id:userToChatID } = req.params
        const myId = req.user._id
        const message= await Message.find ({
            $or : [
                {senderId:myId, receiverId:userToChatID},
                {senderId:userToChatID, receiverId:myId},
            ]
        })
        res.status(200).json(message )
    } catch (error) {
         console.error("Error in messaging", error.message)
       res.status(500).json({error:"Internal server error"})
    }
}

export const sendMessage = async(req,res)=>{
     const {text, image}= req.body;
     const { id: receiverId}=req.params;
     const senderId=req.user._id

     let imageUrl;
     if(image){
        const uploadResponse= await cloudinary.uploader.upload(image)
        imageUrl= uploadResponse.secure_url; 
     }

     const newMessage = new Message({
        senderId,
        receiverId,
        text,
        image: imageUrl
     })

     await newMessage.save()

     res.status(201).json(newMessage)

}
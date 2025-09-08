import mongoose from "mongoose"

export const connectDB = async()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI)
        console.log('Mongo connected')
    }
    catch  (error){
        console.error("Mongo db connection error: ", error)
    }
}
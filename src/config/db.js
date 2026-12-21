import mongoose from "mongoose";

const dbConn =async () => {
    const mongoURI = process.env.MONGO_URI
    await mongoose.connect(mongoURI )
    console.log("database connected successfully");
}
export default dbConn
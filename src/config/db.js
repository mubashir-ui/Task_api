import mongoose from "mongoose";

const dbConn =async (mongoURI) => {
    await mongoose.connect(mongoURI )
    console.log("database connected successfully");
}
export default dbConn
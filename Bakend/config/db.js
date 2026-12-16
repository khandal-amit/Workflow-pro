const mongoose = require ("mongoose");
const connectDB = async () => {
    try{
    await mongoose.connect(process.env.MONGO_URI)

    console.log("mongo db connected successfully");
    }
    catch(error){
        console.error("Database connection failed");
        console.error(error);
        process.exit(1);
    }
}


module.exports = connectDB;
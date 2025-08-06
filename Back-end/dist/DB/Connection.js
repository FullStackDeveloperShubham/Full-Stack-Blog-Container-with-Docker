import mongoose from "mongoose";
// ! Define the connection method
const connectToDB = async () => {
    try {
        const connectionString = await mongoose.connect(`${process.env.MONGODB_URI}`);
        console.log("Connected to mongodb");
    }
    catch (error) {
        console.log("Error to connect database");
        process.exit(1);
    }
};
export default connectToDB;

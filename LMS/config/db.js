const mongoose=require('mongoose')
//stored inside the .env file
const connectDB=async()=>{
    try{
        console.log("Connecting to MongoDB...")

        await mongoose.coonect(process.env.MONGO_URI);

        console.log("MongoDB Connected successfully");
        console.log("Database :",mongoose.connection.name);
        console.log("Host :",mongoose.connection.name);
    }
    catch(error){
        console
    }
}



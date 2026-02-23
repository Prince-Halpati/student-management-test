const mongoose = require("mongoose");
const connectDB = async() => {
    try{
        await mongoose.connect(process.env.DBURL);
        console.log("Mongodb Connected!!");
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

module.exports = connectDB;
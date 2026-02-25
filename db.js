const config = require("./config");

const mongoose = require("mongoose");
const config = require("./config");   // 👈 this opens config file

const connectDB = async () => {
  try {
    await mongoose.connect(config.MONGO_URI||"mongodb://localhost:27017/mongodb");
    console.log("Database Connected");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectDB;
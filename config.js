require("dotenv").config();

module.exports = {
  MONGO_URI: process.env.MONGO_URI || "mongodb://localhost:27017/mongodb",
  PORT: process.env.PORT
};
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI||"mongodb://localhost:27017/mongodb");
    console.log("MongoDB Connected");
  } catch (error) {
    console.log("Database Error:", error);
    process.exit(1);
  }
};

module.exports = connectDB;

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.log("Database Error:", error);
    process.exit(1);
  }
};

module.exports = connectDB;
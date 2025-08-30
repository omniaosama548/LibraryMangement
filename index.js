 const express = require("express");

const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const bookRoutes=require("./routes/bookRoutes")
const borrowRoutes = require("./routes/borrowRoutes");
dotenv.config()
const app=express()
app.use(express.json())
connectDB()
app.get("/", (req, res) => {
  res.send("🚀 Server is Running & MongoDB is Connected!");
});
//routes for auth
app.use("/auth", authRoutes);
//routes for book
app.use("/books",bookRoutes)


app.use("/borrows", borrowRoutes);
const PORT = process.env.PORT || 5000;
//swager config

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
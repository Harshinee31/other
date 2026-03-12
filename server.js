const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname,"public")));


// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/sampleDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));


// Schema
const userSchema = new mongoose.Schema({
    name:String
});

const User = mongoose.model("User",userSchema);


// POST
app.post("/api/users", async(req,res)=>{

const newUser = new User({
name:req.body.name
});

await newUser.save();

res.json({message:"User saved"});

});


// GET
app.get("/api/users", async(req,res)=>{

const users = await User.find();

res.json(users);

});


app.listen(PORT,()=>{
console.log(`Server running at http://localhost:${PORT}`);
});
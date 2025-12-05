require('dotenv').config();
const express=require("express");
const app=express();
const cors=require("cors");
const mongoose=require("mongoose");
app.use(cors({
    origin:"http://localhost:3000/"
}))
async function  main(params) {
    await mongoose.connect("mongodb://127.0.0.1:27017/StoreDb")
}
main()
    .then(()=>{console.log("Mongoose Connection Succesfully ")})
    .catch((e)=>{console.log("Error Occured ",e)})
app.listen(process.env.PORT,()=>{
    console.log(`Port Is Listening At ${process.env.PORT}`);
})

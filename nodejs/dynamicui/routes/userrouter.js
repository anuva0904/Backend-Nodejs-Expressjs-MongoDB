//core modules
const path =require("path");

//External module
const express =require("express");
const userRouter =express.Router();

// Local Module
const { registeredhome } = require("./hostrouter");

userRouter.get("/",(req,res,next)=>{
  console.log(registeredhome);
  res.render("home",{registeredhome :registeredhome, pageTitle : "Airbnb"});
});

module.exports = userRouter;

////Core modules
const path =require('path');

//External modules
const express =require('express');
const contactRouter = express.Router();

//local module
const rootDir = require('../util/pathutil');

contactRouter.get("/contact-us",(req,res,next)=>{
  res.sendFile(path.join(rootDir,"views","contactus.html"));
});

contactRouter.post("/contact-us",(req,res,next)=>{
  console.log(req.body);
  res.sendFile(path.join(rootDir,"views","contacted.html"));
});

module.exports= contactRouter;
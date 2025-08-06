//core modules
const path =require("path");

//External module
const express =require("express");
const hostRouter =express.Router();

// Local Module
const rootDir = require("../util/pathutil");


hostRouter.get("/add-home",(req,res,next)=>{
  res.sendFile(path.join(rootDir,'views','addhome.html'));
});



hostRouter.post("/add-home",(req,res,next)=>{
  console.log(req.body);
  res.sendFile(path.join(rootDir,'views','addedhome.html'));
});

module.exports = hostRouter;
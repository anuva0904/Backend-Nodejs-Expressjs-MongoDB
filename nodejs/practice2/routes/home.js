//Core modules
const path =require('path');
//External modules
const express =require('express');
const homeRouter = express.Router();

//local module
const rootDir = require('../util/pathutil');

homeRouter.get("/",(req,res,next)=>{
  res.sendFile(path.join(rootDir,"views","home.html"));
});

module.exports=homeRouter;
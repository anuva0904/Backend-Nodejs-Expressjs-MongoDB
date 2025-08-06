//core modules
const path =require("path");

//External module
const express =require("express");
const hostRouter =express.Router();

// Local Module
const rootDir = require("../util/pathutil");


hostRouter.get("/add-home",(req,res,next)=>{
  res.render('addhome',{pageTitle : "Add-home"});

});

const registeredhome=[];

hostRouter.post("/add-home",(req,res,next)=>{
  console.log("home registration succesfull for :", req.body);
  registeredhome.push(req.body);
  res.render('addedhome',{pageTitle : "Added-home"});
});

exports.hostRouter = hostRouter;
exports.registeredhome=registeredhome;
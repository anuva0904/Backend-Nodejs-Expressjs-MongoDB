//core modules
const path =require("path");
//External module
const express =require("express");
const app = express();

//local module
const userRouter = require("./routes/userrouter");
const hostRouter = require("./routes/hostrouter");
const rootDir =require("./util/pathutil");


app.use((req,res,next)=>{
  console.log(req.url,req.method);
  next();
});


app.use(express.urlencoded());
app.use(userRouter);
app.use("/host",hostRouter); 

app.use(express.static(path.join(rootDir,"public")));

app.use((req,res,next)=>{
  res.status(404).sendFile(path.join(rootDir,'views','404.html'));
});

const port =4000;
app.listen(port,()=>{
  console.log(`Server is running on port ${port}`);
});

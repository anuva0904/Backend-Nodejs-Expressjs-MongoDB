// Core Module
const path = require('path');
//External module
const express =require("express");

//local module
const userRouter = require("./routes/userrouter");
const {hostRouter} = require("./routes/hostrouter");
const errorController =require('./controller/error');
const { default:mongoose} = require('mongoose');

const app = express();
app.set('view engine', 'ejs');
app.set('views', 'views');
app.use((req,res,next)=>{
  console.log(req.url,req.method);
  next();
});

app.use(express.urlencoded());
app.use(userRouter);
app.use("/host",hostRouter); 
app.use(errorController.pageNotFound);
app.use(express.static(path.join(__dirname, 'public')));

const port =4000;
const dbPath='mongodb+srv://root:root@cluster1.iruefvz.mongodb.net/airbnb?retryWrites=true&w=majority&appName=Cluster1';
mongoose.connect(dbPath).then(()=>{
  console.log('connected to mongo');
  app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
  });
}).catch(err=>{
  console.log('error while connecting');
});





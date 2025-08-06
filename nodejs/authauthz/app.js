// Core Module
const path = require('path');
//External module
const express =require("express");
const session=require("express-session");
const MongoDBStore=require("connect-mongodb-session")(session);
const dbPath='mongodb+srv://root:root@cluster1.iruefvz.mongodb.net/airbnb?retryWrites=true&w=majority&appName=Cluster1';


//local module
const userRouter = require("./routes/userrouter");
const authRouter = require("./routes/authRouter")
const {hostRouter} = require("./routes/hostrouter");
const errorController =require('./controller/error');
const { default:mongoose} = require('mongoose');

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');


const store =new MongoDBStore({
  uri:dbPath,
  collection:'sessions'
});
store.on('error', (error) => {
  console.error('Session store error:', error);
});
app.use((req,res,next)=>{
  console.log(req.url,req.method);
  next();
});
app.use(express.urlencoded());

app.use(session({
  secret:'Airbnbcode',
  resave:false,
  saveUninitialized:true,
  store:store
}));
app.use((req, res, next) => {
  //console.log('cookies check middleware');
 // req.isLoggedIn=req.get('Cookie')? req.get('Cookie').split('=')[1]==='true':false;
  req.isLoggedIn = req.session.isLoggedIn
  next();
})


app.use(authRouter);
app.use(userRouter);
app.use("/host", (req, res, next) => {
  if (req.isLoggedIn) {
    next();
  } else {
    res.redirect("/login");
  }
});
app.use("/host",hostRouter); 

app.use(errorController.pageNotFound);


app.use(express.static(path.join(__dirname, 'public')));

const port =4000;

mongoose.connect(dbPath).then(()=>{
  console.log('connected to mongo');
  app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
  });
}).catch(err=>{
  console.log('error while connecting');
});





// Core Module
const path = require('path');
//External module
const express =require("express");
const { default:mongoose} = require('mongoose');
const bodyParser =require('body-parser');
const cors = require('cors');
const dbPath='mongodb+srv://root:root@cluster1.iruefvz.mongodb.net/tood?retryWrites=true&w=majority&appName=Cluster1';
const todoItemsRouter = require('./routes/todoItemsRouter');

const errorController =require('./controller/error');

const app = express();

app.use(express.urlencoded());
app.use(express.json());
app.use(cors());


app.use('/api/todo', todoItemsRouter);
app.use(errorController.pageNotFound);

const port =4000;

mongoose.connect(dbPath).then(()=>{
  console.log('connected to mongo');
  app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
  });
}).catch(err=>{
  console.log('error while connecting');
});
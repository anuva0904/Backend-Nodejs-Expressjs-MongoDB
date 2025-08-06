//core modules
//const http = require('http');

//external modules
const express = require('express');


//local modules

const requestHandler =require('./user');

const app =express();
app.use('/',(req,res,next)=>{
  console.log('1.First middleware',req.url ,req.method);
  next();
});

app.use('/submit-details',(req,res,next)=>{
  res.send("<h1>Submit-details Express js</h1>");
  console.log('2.Second middleware',req.url ,req.method);

});

//const server = http.createServer(app);


const PORT = 3005;
app.listen(PORT, () => { //creating server using expressjs
  console.log(`Server running on address http://localhost:${PORT}`);
});
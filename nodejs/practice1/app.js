const express =require('express');
const app = express();


app.use((req,res,next)=>{
  console.log('1.middleware');
  console.log(req.method);
  next();
});

app.use((req,res,next)=>{
  console.log('2.middleware');
  console.log( req.method);
  next();
});

// app.use((req,res,next)=>{
//   console.log('3.middleware');
//   res.send("<p>Response send</p>");
// });

app.get("/",(req,res,next)=>{
  console.log('4.middleware-handling / for get');
  res.send(`<p>Home page</p>`);
});

app.get("/contact-us",(req,res,next)=>{
  console.log('5.middleware- handling /contact-us for get');
  res.send(`<p>Contact-us page</p>
  <form action='/contact-us' method=POST>
  <input type="text" name="username" placeholder="Enter your name">
  <input type="email" name="email" placeholder="Enter your email"><br>
  <br><input type="submit" value="Submit">
  </form>`);
});

app.post("/contact-us",(req,res,next)=>{
  console.log('6.middleware- handling /contact-us for post');
  res.send("we will contact you shortly.")
  
});



const port =4000;
app.listen(port,()=>{
  console.log(`server is running on port ${port}`);
});


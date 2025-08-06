const http= require("http");
const fs= require('fs');

const server =http.createServer((req,res)=>{
  console.log(req.url, req.method);
 if (req.url==='/'){
  res.write(`<h1>Home page</h1>`);
  return res.end();
 }
 else if (req.url.toLowerCase()==='/men'){
  res.write(`<h1>men page</h1>`);
  return res.end();
 }
 else if (req.url.toLowerCase()==='/women'){
  res.write(`<h1>women page</h1>`); 
  return res.end();
 }
 else if (req.url.toLowerCase()==='/kids'){
  res.write(`<h1>kids  page</h1>`);
  return res.end();
 }
 else if (req.url.toLowerCase()==='/cart'){
  res.write(`<h1>Cart page</h1>`);
  return res.end();
 }
 res.write(`
 <html lang="en">
<head>
 <title>Practice set 1</title>
</head>
<body>
 <nav>
   <ul>
     <li><a href="/Home">Home</a></li>
     <li><a href="/Men">Men</a></li>
     <li><a href="/Women">Women</a></li>
     <li><a href="/Kids">Kids</a></li>
     <li><a href="/Cart">Cart</a></li>
   </ul>
 </nav>
 
</body>
</html>`);
res.end();

});

const port =3002;
server.listen(port, ()=>{
  console.log("Server is running on port 3002");
});


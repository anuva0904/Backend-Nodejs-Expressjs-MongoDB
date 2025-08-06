const http = require('http');
/*function requestlistener(req,res){
  console.log(req);
}*/
const server=http.createServer((req,res)=>{
  //console.log(req)
  console.log(req.url ,req.method ,req.headers);
  //process.exit();
  if (req.url=="/" ){
  res.setHeader('Content-Type','text/html');
  res.write('<html>');
  res.write('<head><title> Complete coding </title></head>');
  res.write('<body><h1> Welcome to node js server 3000 home page</h1></body>');
  res.write('</html>');
  return res.end();
  } else if (req.url ==="/products"){
  res.setHeader('Content-Type','text/html');
  res.write('<html>');
  res.write('<head><title> Complete coding </title></head>');
  res.write('<body><h1> Welcome to node js server 3000 products page</h1></body>');
  res.write('</html>');
  return res.end();
  } 
  res.setHeader('Content-Type','text/html');
  res.write('<html>');
  res.write('<head><title> Complete coding </title></head>');
  res.write('<body><h1> Welcome to node js server 3000</h1></body>');
  res.write('</html>');
  res.end();

});
const port = 3000;
server.listen(port,()=>{
  console.log(`Server running on port ${port}.`);
});

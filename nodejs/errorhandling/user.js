const http = require('http');
const testingsyntax=require('./syntax');
const runtimeerr=require('./runtime');
const logicalerr=require('./logical');

const server = http.createServer((req,res)=>{
  console.log(req.url,req.method);
  testingsyntax();
  runtimeerr();
  logicalerr();
});

const PORT = 3005;
server.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
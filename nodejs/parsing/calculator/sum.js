const sumRequestHandler = (req, res) => {
  console.log("In sum request Handler", req.url)
  const body=[];
  req.on('data', (chunk)=>{
    body.push(chunk);
  });
  req.on('end', ()=>{
    const finalbody=Buffer.concat(body).toString();
    const params =new URLSearchParams(finalbody);
    const bodyobj = Object.fromEntries(params);
    const sum = Number(bodyobj.first ) + Number(bodyobj.second);

    res.setHeader('Content-Type', 'text/html');
    res.write(`
      <html>
        <head><title>Practise Set</title></head>
        <body>
          <h1>Your result is ${sum} </h1>
        </body>  
      <html>  
    `);  
    return res.end();
  });

    


}

exports.sumRequestHandler=sumRequestHandler;
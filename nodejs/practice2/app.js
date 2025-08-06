//External modules
const express =require('express');
const app =express();

//local modules
const homeRouter =require("./routes/home");
const contactRouter =require("./routes/contactus");
app.use(express.urlencoded());

app.use(homeRouter);
app.use(contactRouter);

const port =4000;
app.listen(port,()=>{
  console.log(`server is running on port ${port}`);
});

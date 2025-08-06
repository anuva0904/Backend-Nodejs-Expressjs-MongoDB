const fs =require('fs');
console.log('1.Start of script');

//synchronous file reading
console.log('2. reading file -sync')
const data = fs.readFileSync('app.txt','utf8');
console.log(data);
console.log('3.end of script sync');

//aysnchronous file reading 
console.log('4. reading file -async')
fs.readFile('app.txt','utf8' ,(error, dataasync)=>{
  if (error) throw error;
  console.log('5. Async file read completed')
  console.log(dataasync);
});

console.log('6.End');

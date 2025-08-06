//core modules
const fs=require('fs');
const path=require('path');
//local modules
const rootDir=require('../util/pathutil');
const { registeredhome } = require('../../mvc/routes/hostrouter');
const homedatapath=path.join(rootDir,'data', 'homes.json');
const Favourite = require("./favourites");

module.exports = class Home{
   constructor(houseName, price, location, rating, photoUrl) {
    this.houseName = houseName;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this.photoUrl = photoUrl;}
    
    save() {
      Home.fetchAll((registeredHomes) => {
        if (this.id) { // edit home case
          registeredHomes = registeredHomes.map(home => 
            home.id === this.id ? this : home);
        } else { // add home case
          this.id = Math.random().toString();
          registeredHomes.push(this);
        }
        
        fs.writeFile(homedatapath, JSON.stringify(registeredHomes), (error) => {
          console.log("File Writing Concluded", error);
        });
      });
    }

    static fetchAll(callback){
      fs.readFile(homedatapath,(err,data)=>{
        callback(!err ? JSON.parse(data) : []);
      })
    }

    static FindById(homeId, callback){
      this.fetchAll(homes=>{
       const homeFound= homes.find(homes=>homes.id === homeId);
       callback(homeFound);
      })
    }

    static deleteById(homeId, callback) {
      this.fetchAll(homes => {
        homes = homes.filter(home => home.id !== homeId);
        fs.writeFile(homedatapath, JSON.stringify(homes), error => {
          Favourite.deleteById(homeId, callback);
        });
      })
    }
}
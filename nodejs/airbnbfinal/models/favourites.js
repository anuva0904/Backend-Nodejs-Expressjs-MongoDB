// Core Modules
const fs = require("fs");
const path = require("path");
const rootDir = require("../util/pathutil");

const favouriteDataPath = path.join(rootDir, "data", "favourites.json");

module.exports = class Favourite {

  static addToFavourite(homeId, callback) {
    Favourite.getFavourites((favourites) => {
      if (favourites.includes(homeId)) {
        callback("Home is already marked favourite");
      } else {
        favourites.push(homeId);
        fs.writeFile(favouriteDataPath, JSON.stringify(favourites), callback);
      }
    });
  }

  static getFavourites(callback) {
    fs.readFile(favouriteDataPath, (err, data) => {
      callback(!err ? JSON.parse(data) : []);
    });
  }

   static deleteById(delHomename, callback) {
       Favourite.getFavourites(homenames => {
       homenames = homenames.filter(homename => delHomename !== homename);
       fs.writeFile(favouriteDataPath, JSON.stringify(homenames),callback);
     })
   }
};
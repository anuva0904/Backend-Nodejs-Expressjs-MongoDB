const Home = require('../models/home');
const Favourite = require('../models/favourites');

exports.getIndex = (req, res, next) => {
  Home.fetchAll().then(([registeredhome,fields])=>{
    res.render("store/index", { registeredhome, pageTitle: "index" });
  });
};

exports.getHome = (req, res, next) => {
  Home.fetchAll().then(([registeredhome,fields])=>{
    res.render("store/home", { registeredhome, pageTitle: "Airbnb" });
  });
};

exports.getBookings = (req, res, next) => {
  Home.fetchAll().then(([registeredhome,fields])=>{
    res.render("store/bookings", { registeredhome, pageTitle: "Bookings" });
  });
};

exports.getFavourites = (req, res, next) => {
  Favourite.getFavourites((favourites) => {
    Home.fetchAll().then(([registeredhome,fields])=>{
      const favouriteHomes = registeredhome.filter(home => favourites.includes(home.id));
      res.render("store/favourites", { favouriteHomes, pageTitle: "Favourites" });
    });
  });
};

exports.postAddtofavourite = (req, res, next) => {
  console.log('Adding to favourites:', req.body);
  Favourite.addToFavourite(req.body.id, (error) => {
    if (error) {
      console.log("Error while marking favourite:", error);
    }
    res.redirect("/favourites");
  });
};

exports.postRemoveFromFavourite = (req, res, next) => {
  const homeId = req.params.homeId;
  Favourite.deleteById(homeId, error => {
    if (error) {
      console.log('Error while removing from Favourite', error);
    }
    res.redirect("/favourites");
  })
}



exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.FindById(homeId).then(([homes]) => {
    const home = homes[0];
    if (!home) {
      console.log('Home not found');
      res.redirect('/home');
    } else {
      res.render('store/home-details', {
        home,
        pageTitle: "Home-details"
      });
    }
  });
};



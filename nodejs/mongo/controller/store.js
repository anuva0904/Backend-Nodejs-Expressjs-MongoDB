const Home = require('../models/home');
const Favourite = require('../models/favourites');

exports.getIndex = (req, res, next) => {
  Home.fetchAll().then(registeredhome=>{
    res.render("store/index", { registeredhome, pageTitle: "index" });
  });
};

exports.getHome = (req, res, next) => {
  Home.fetchAll().then(registeredhome=>{
    res.render("store/home", { registeredhome, pageTitle: "Airbnb" });
  });
};

exports.getBookings = (req, res, next) => {
  Home.fetchAll().then(registeredhome=>{
    res.render("store/bookings", { registeredhome, pageTitle: "Bookings" });
  });
};

exports.getFavourites = (req, res, next) => {
  Favourite.getFavourites().then(favourites => {
    favourites=favourites.map(fav=> fav.houseId)
    Home.fetchAll().then(registeredhome=>{
      const favouriteHomes = registeredhome.filter(home => favourites.includes(home._id.toString()));
      res.render("store/favourites", { favouriteHomes, pageTitle: "Favourites" });
    });
  });
};

exports.postAddtofavourite = (req, res, next) => {
  const homeId = req.body.id;
  const fav = new Favourite(homeId);
  fav.save().then(result => {
    console.log('Fav added: ', result);
  }).catch(err => {
    console.log("Error while marking favourite: ", err);
  }).finally(() => {
    res.redirect("/favourites");
  })
};

exports.postRemoveFromFavourite = (req, res, next) => {
  const homeId = req.params.homeId;
  Favourite.deleteById(homeId).then(result => {
    console.log('Fav deleted: ', result);
  }).catch(err => {
    console.log("Error while deleting favourite: ", err);
  }).finally(() => {
    res.redirect("/favourites");
  })
}

exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.FindById(homeId).then(home => {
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



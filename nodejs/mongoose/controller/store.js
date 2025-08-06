const Home = require('../models/home');
const Favourite = require('../models/favourites');
exports.getIndex = (req, res, next) => {
  Home.find().then(registeredhome=>{
    res.render("store/index", { registeredhome, pageTitle: "index" });
  });
};
exports.getHome = (req, res, next) => {
  Home.find().then(registeredhome=>{
    res.render("store/home", { registeredhome, pageTitle: "Airbnb" });
  });
};
exports.getBookings = (req, res, next) => {
  Home.find().then(registeredhome=>{
    res.render("store/bookings", { registeredhome, pageTitle: "Bookings" });
  });
};
exports.getFavourites = (req, res, next) => {
  Favourite.find().populate('houseId').then(favourites => {
    const favouriteHomes=favourites.map(fav=> fav.houseId)
    res.render("store/favourites", { favouriteHomes, pageTitle: "Favourites" });
    });
  };
exports.postAddtofavourite = (req, res, next) => {
  const homeId = req.body.id;
  Favourite.findOne({houseId: homeId}).then((fav) => {
    if (fav) {
      console.log("Already marked as favourite");
    } else {
      fav = new Favourite({houseId: homeId});
      fav.save().then((result) => {
        console.log("Fav added: ", result);
      });
    }
    res.redirect("/favourites");
  }).catch(err => {
    console.log("Error while marking favourite: ", err);
  });
};
exports.postRemoveFromFavourite = (req, res, next) => {
  const homeId = req.params.homeId;
  Favourite.findOneAndDelete({houseId:homeId}).then(result => {
    console.log('Fav deleted: ', result);
  }).catch(err => {
    console.log("Error while deleting favourite: ", err);
  }).finally(() => {
    res.redirect("/favourites");
  })
}
exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId).then(home => {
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




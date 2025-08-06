const Home =require('../models/home');


exports.getAddHome=((req,res,next)=>{
  res.render('host/edithome',{pageTitle : "Add-home", editing: false});
  });

exports.postAddHome=((req,res,next)=>{
  const { houseName, price, location, rating, photoUrl ,description} = req.body;
  const home = new Home(houseName, price, location, rating, photoUrl,description);
  home.save().then(() => {
    console.log('Home Saved successfully');
  });

  res.redirect("/host/host-home-list");
});

exports.getHostHome =((req,res,next)=>{
  Home.fetchAll().then(([registeredhome,fields])=>{
    res.render("host/host-home-list",{registeredhome :registeredhome, pageTitle : "host-home-list"});
  });
});

exports.getEditHome=((req,res,next)=>{
  const homeId = req.params.homeId;
  const editing=req.query.editing ==='true';
  Home.FindById(homeId).then(([homes]) => {
    const home = homes[0];
    if(!home){
      console.log('Home not found');
      return res.redirect('/host/host-home-list');
    }
    console.log(homeId,editing, home);
    res.render('host/edithome',{pageTitle : "Edit-home", editing: editing, home: home});
  });
  });

  exports.postEditHome=((req,res,next)=>{
    const { id, houseName, price, location, rating, photoUrl ,description} = req.body;
    const home = new Home(houseName, price, location, rating, photoUrl,description,id);
    home.save().then(result => {
      console.log('Home updated ', result);
    });
  
    res.redirect('/host/host-home-list');
  });

  exports.postDeleteHome = (req, res, next) => {
    const homeId = req.params.homeId;
    console.log('Came to delete ', homeId);
    Home.deleteById(homeId).then(()=>
    {res.redirect("/host/host-home-list")}).catch(error=>{
      console.log('error while deleting home', error);
    })
  };











const express=require("express");
const session=require("express-session");
const body =require("body-parser");
const MongodbStore=require("connect-mongodb-session")(session);
const mongoose=require("mongoose");

require("dotenv").config();
const app=express();
//-----------------

//boy-parser
app.use(body.urlencoded());
//EJS
app.set("view engine","ejs");
app.set("views","views");

//sessions ---------connections

const store = new MongodbStore({
  uri: process.env.MONGO_URI,
  collection: "sessions"
});


app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: store
}));

app.use((req, res, next) => {
  req.isLoggedIn = req.session.isLoggedIn ;
 
  next();
});

app.use((req,res,next)=>{
  console.log("cookie",req.get("cookie"))
  next()
});

app.use("/host", (req, res, next) => {
  if (req.session.isLoggedIn) {
    next();
  } else {
    res.redirect("/login");
  }
});
// ------------//


///routes
const homeRouter = require("./routes/homPage");
const { hostRouter } = require("./routes/host");
const storeRouter = require("./routes/store");
const detailsRouter = require("./routes/details");
const cartRouter = require("./routes/cart");
const deleteRouter = require("./routes/host delete");
const editRouter = require("./routes/edit");
const logInandlogOutRouter = require("./routes/login&logout");


//connections
app.use(homeRouter);
app.use(hostRouter);
app.use(storeRouter);
app.use(detailsRouter);

app.use("/cart", (req, res, next) => {
  if (req.session.isLoggedIn) {
    next();
  } else {
    res.redirect("/login");
  }
});
app.use(cartRouter);
app.use(deleteRouter);
app.use("/host",editRouter);
app.use(logInandlogOutRouter);




//port stuff

const port = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(port, () => {
     console.log(`🚀 Server running at http://localhost:${port}`);;
    });
  })
  .catch(err => {
    console.error("❌ MongoDB connection failed:", err);
  });

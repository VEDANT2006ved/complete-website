if(process.env.NODE_ENV !== "production")
{
    require('dotenv').config();
}


const express = require("express");
const app = express();  
const mongoose = require("mongoose");
const listing = require("./models/listingschema.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema , reviewSchema } = require("./joischema.js");
const Review = require("./models/review.js");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");


const dburl = process.env.ATLASDB_URL;
 


//route
const Listingroutes = require("./routes/listingroute.js");
const reviewroutes = require("./routes/reviewroute.js");
const userroutes = require("./routes/userroute.js");



app.engine('ejs', ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended : true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"/public")));



const store = MongoStore.create({
    mongoUrl: dburl,
    crypto: {
        secret: "mysupersecretcode",
    },
    touchAfter: 24 * 3600,
});



store.on("error", (err) => {
    console.log("Error in Mongobb session store", err);
});


const sessionoption = {
    store,
    secret: "mysupersecretcode",
    resave: false,
    saveUninitialized: false, // ✅ better
    cookie: {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    },
};

app.use(session(sessionoption));
app.use(flash());

//pasword and username check in login
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());





app.use((req,res,next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.curuser = req.user;
    next();
}); 


async function main() {
  await mongoose.connect(dburl);


}

main().then(() => {
    console.log("connected to mongoose");
})
.catch(err => console.log(err));

// app.get("/",(req,res) => {
//     res.send("server working");
// });




// show route
app.get("/show/:id", wrapAsync(async (req,res) => {
    let { id } = req.params;    
    const IDinformation= await listing.findById(id).populate({path: "reviews",populate : {path : "author",},}).populate("owner");
    if(!IDinformation)
        {
            req.flash("error","Listing you requested for dose not exist!");
            return res.redirect("/listing");
        }
    res.render("Alllisting/information",{IDinformation})
}));





//listing route 
app.use("/listing",Listingroutes);
//review route 
app.use("/listing/:id/review",reviewroutes);
//user route
app.use("/",userroutes);



app.all(/.*/, (req,res,next) => {
    next(new ExpressError(404 , "page not found"));
});

app.use((err,req,res,next) => {
    let {statusCode = 500 , message = "something went wrong"} = err;
    res.status(statusCode).render("Alllisting/error.ejs", { message });
});

app.listen(8080 , () => {
    console.log("Server successfully send the request");
});


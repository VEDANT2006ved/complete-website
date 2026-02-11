const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

//for controllers file
const user_controllers = require("../controllers/user.js");


router.route("/signup")
.get(user_controllers.newsignup)
.post(wrapAsync(user_controllers.signup) );



router.route("/login")
.get(user_controllers.newlogin )
.post(saveRedirectUrl, passport.authenticate("local", {failureRedirect : "/login", failureFlash : true,}),
user_controllers.logins
);



router.get("/logout",user_controllers.logout);

module.exports = router;

const listing = require("../models/listingschema.js");
const User = require("../models/user.js");


module.exports.newsignup =  (req,res) => {
    res.render("users/usersignup.ejs");
};


module.exports.signup = async (req , res ,next  ) => {
    try{
        let{username , email , password } = req.body;
        const newUser = new User({ email , username});
        const registeredUser = await User.register(newUser , password);
        console.log(registeredUser);

        req.login(registeredUser, function(err) {
            if (err) 
                {
                    return next(err);
                }
            req.flash("success","wellcome to wanderlust!");
            res.redirect("/listing");
        });

    
    } catch(e) {
        req.flash("error",e.message);
        res.redirect("/signup");
    }
};


module.exports.logins = async (req ,res) => {
    req.flash("success", "welcome back to wanderlust!");
    const redirectUrl = res.locals.redirectUrl || "/listing";
    res.redirect(redirectUrl);
};


module.exports.logout =  (req,res,next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success","You are logged out!");
        res.redirect("/listing");
    });
};


module.exports.newlogin =  (req,res) => {
    res.render("users/userlogin.ejs");
};
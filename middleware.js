const listing = require("./models/listingschema.js");
const Review = require("./models/review.js");

module.exports.Loginuser = (req , res ,next) => {
    if(!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","You must be logged");
        return res.redirect("/login");
    }
    next();
};


module.exports.saveRedirectUrl = (req, res, next) => {                                      
    if(req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};



module.exports.isowner = async(req, res, next) => {
    let { id } = req.params;
    let Listing = await listing.findById(id);
    if (!Listing.owner.equals(res.locals.curuser._id))
    {
        req.flash("error","You are not a owner of listing");
        return res.redirect(`/show/${id}`);
    }
    next();
};  



module.exports.isreviewauthor = async (req, res, next) => {
    const { id, reviewId } = req.params;

    const review = await Review.findById(reviewId);

    if (!review.author.equals(res.locals.curuser._id)) {
        req.flash("error", "You are not the author of this review");
        return res.redirect(`/show/${id}`);
    }

    next();
};

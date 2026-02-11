const express = require("express");
const router = express .Router({mergeParams : true});
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema , reviewSchema } = require("../joischema.js");
const Review = require("../models/review.js");
const listing = require("../models/listingschema.js");
const {Loginuser ,isreviewauthor} = require("../middleware.js");


//for controllers file
const review_controllers = require("../controllers/review.js");

// VALIDATION review
const validatereview = (req , res , next) => {
    let { error } = reviewSchema.validate(req.body);

    if(error)
    {
        let errormsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400,errormsg);
    }
    else
    {
        next();
    }
};



router.post("/" ,Loginuser,validatereview , wrapAsync(review_controllers.newreview));


router.delete("/:reviewId",Loginuser,isreviewauthor,wrapAsync(review_controllers.reviewshow));


module.exports = router;



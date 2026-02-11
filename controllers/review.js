const listing = require("../models/listingschema.js");
const Review = require("../models/review.js");

module.exports.newreview = async(req,res) => {
    let Listing = await listing.findById(req.params.id);

    let newReview = new Review(req.body.review);
    newReview.author = req.user._id;

    Listing.reviews.push(newReview);

    await newReview.save();
    await Listing.save();    
    req.flash("success","New Review Created!");
    res.redirect(`/show/${Listing._id}`);

};

module.exports.reviewshow = async(req,res) => {
    let {id , reviewId} = req.params;

    await listing.findByIdAndUpdate(id, {$pull: {reviews : reviewId}});

    await Review.findByIdAndDelete(reviewId);

    req.flash("success","Review Deleted");
    res.redirect(`/show/${id}`);
};
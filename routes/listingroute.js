const express = require("express");
const router = express .Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema , reviewSchema } = require("../joischema.js");
const listing = require("../models/listingschema.js");
const {Loginuser , isowner} = require("../middleware.js");
const multer  = require('multer');
const {storage} = require("../cloudconfiger.js");
const upload = multer({ storage });





//for controllers file
const listing_controllers = require("../controllers/listings.js");


// VALIDATION listing 
const validateListing = (req , res , next) => {
    let { error } = listingSchema.validate(req.body);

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


// all listing rout 
//create OR save OR ADD Route
router.route("/")
.get(wrapAsync(listing_controllers.index))
.post(Loginuser, validateListing,upload.single('listing[image]') ,wrapAsync(listing_controllers.newlisting));


// New route 
router.get("/new", Loginuser,wrapAsync(listing_controllers.newform));


router.get("/:id/edit",Loginuser,isowner,wrapAsync(listing_controllers.editform));

router.put("/:id",Loginuser,isowner ,validateListing,upload.single('listing[image]'),wrapAsync(listing_controllers.editedlisting));


//Delete Route
router.delete("/:id/delete",Loginuser,isowner,wrapAsync(listing_controllers.deletelisting));


module.exports = router;
const listing = require("../models/listingschema.js");

module.exports.index = async (req,res) => {
    const alllisting = await listing.find({});
    res.render("Alllisting/index",{alllisting})
};


module.exports.newform = async (req,res) => {
    res.render("Alllisting/Newlisting")
};


// module.exports.newlisting = async (req,res,next) => {
//     let url = req.file.path;
//     let filename = req.file.filename;

//     const Addlisting = new listing(req.body.listing);
//     Addlisting.owner = req.user._id;
//     Addlisting = { url , filename};
//     await Addlisting.save();
//     req.flash("success","New Listing Created!");
//     res.redirect("/listing");
// };


//this before map code 


// module.exports.newlisting = async (req, res, next) => {
//     const { path: url, filename } = req.file;

//     const Addlisting = new listing(req.body.listing);
//     Addlisting.owner = req.user._id;

//     Addlisting.image = { url, filename };

//     await Addlisting.save();

//     req.flash("success", "New Listing Created!");
//     res.redirect("/listing");
// };










module.exports.newlisting = async (req, res, next) => {
    const { path: url, filename } = req.file;
    
    // Parse coordinates if they exist
    if (req.body.listing.coordinates) {
        req.body.listing.coordinates.lat = parseFloat(req.body.listing.coordinates.lat);
        req.body.listing.coordinates.lng = parseFloat(req.body.listing.coordinates.lng);
    }
    
    const Addlisting = new listing(req.body.listing);
    Addlisting.owner = req.user._id;
    Addlisting.image = { url, filename };

    await Addlisting.save();

    req.flash("success", "New Listing Created!");
    res.redirect("/listing");
};











module.exports.editform = async (req,res) => {
    let { id } = req.params;    
    const ID = await listing.findById(id);
    if (!ID) {
        req.flash("error","Listing you requested for does not exist");
        res.redirect("/listing");
    }

    let originalimage = ID.image.url;
    originalimage = originalimage.replace("/upload", "/upload/w_250");
    res.render("Alllisting/Edit", {ID , originalimage});
};

module.exports.editedlisting = async (req, res) => {
    let { id } = req.params;

    // get the document
    const Editlisting = await listing.findByIdAndUpdate(
        id,
        { ...req.body.listing },
        { new: true }
    );

    // if new image uploaded
   if (req.file) {
    const { path: url, filename } = req.file;
    Editlisting.image = { url, filename };
    await Editlisting.save();
}


    req.flash("success", "Listing Updated");
    res.redirect(`/show/${id}`);
};



module.exports.deletelisting = async(req,res) => {
    let { id } = req.params;
    await listing.findByIdAndDelete(id);
    req.flash("success","Listing Deleted");
    res.redirect("/listing");
};
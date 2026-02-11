const mongoose = require("mongoose");
const review = require("./review");

const schema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
      url : String,
      filename : String,
},


    price: Number,
    location: String,
    country: String,
    coordinates: {
        lat: Number,
        lng: Number
    },
    city: String,
    reviews : [
      {   
      type: mongoose.Schema.Types.ObjectId,
      ref : "Review", 
    },
  ],


  owner : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "User",
  },

});


schema.post("findOneAndDelete",async(listing) => {
  if(listing)
  {
    await review.deleteMany({ _id: { $in: listing.reviews }});
  }
});

const listing = mongoose.model("listing", schema);
module.exports = listing;
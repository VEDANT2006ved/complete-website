const mongoose = require("mongoose");
const passportLocalMongoose = require('passport-local-mongoose').default;



const schema = new mongoose.Schema({
    email : {
        type : String,
        required : true,
    },
});


schema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User",schema);


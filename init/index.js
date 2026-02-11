const mongoose = require("mongoose");
const initData = require("./Data.js");
const listing = require("../models/listingschema.js");

main().then(() => {
    console.log("connected to mongoose");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');


}



const inilizationDB = async () => {
    await listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner:"697fa1f3528aa99638d79f11",
    }));
    await listing.insertMany(initData.data);
    console.log("Data inilization");
};

inilizationDB();    
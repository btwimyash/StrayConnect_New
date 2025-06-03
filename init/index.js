const mongoose = require('mongoose');
const initData = require("./data.js");
const Listings = require("../models/listings.js");

main().then(() => { console.log("Connected to DB") })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/strayconnect');
}

const initDB = async ()=>{
    await Listings.deleteMany({});
    await Listings.insertMany(initData.data);
    console.log("data is initialized!");
}

initDB();
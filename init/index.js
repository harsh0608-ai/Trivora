const mongoose = require('mongoose');
const initData = require('./data.js');
const Listing=require('../models/listing.js');

main().then(() => {
    console.log("Connected to MongoDB");
}).catch(err => {
    console.log("Error connecting to MongoDB:", err);
});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/trivora");
};
    
const initDB=async()=>{
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>{
        return {...obj,owner:"6921c9b63aa6871764c12f2a"};
    });
    await Listing.insertMany(initData.data,{runValidators:true});
    console.log("Database Initialized");
}
initDB();
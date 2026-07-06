const mongoose = require('mongoose');

const mongo_url = process.env.MONGO_URL;

console.log("Mongo URL:", mongo_url);

mongoose.connect(mongo_url)
    .then(() => {
        console.log('MongoDB Connected...');
    })
    .catch((err) => {
        console.log('MongoDB Connection Error:', err);
    });
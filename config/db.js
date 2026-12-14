const mongoose = require('mongoose');

const dbConnect = async (req,res) => {
    try {
        // console.log(process.env.DATABASE_URL);
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("DB connected");
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
};

module.exports = dbConnect;
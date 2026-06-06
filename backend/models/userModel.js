const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    Name:String,
    Age:Number,
    Dept:String,
    Mark:Number
});
module.exports=mongoose.model('users', userSchema);


const {mongoose} = require("mongoose");
const UserSchema = new mongoose.Schema({
        email:{
            type:String,
            required:true,
            unique:true
        },
        firstName:{
            type:String,
            required:true,
        },
        gender:{
            type:String,
        },
        jobTitle:{
            type:String,
        }
    },{timestamps:true})

const User = mongoose.model('User',UserSchema);

module.exports = {User};

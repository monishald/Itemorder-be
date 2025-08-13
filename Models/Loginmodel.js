const mongoose = require('mongoose')

const userSchema = mongoose.Schema({
    id: { type: Number, unique: true, required: true },
    name: { type: String, required: true },
    address: { type: String, required: true },
    password: { type: String, required: true },
     email: { type: String, unique: true, required: true }
})



// create model
const loginmodel = mongoose.model('Login', userSchema)// create db name in moongoose


module.exports = loginmodel
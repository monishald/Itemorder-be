const mongoose = require('mongoose')

const Productschema = mongoose.Schema({
    id: { type: Number, unique: true, required: true },
    proname: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    stock: { type: String },
    // createdAt: {
    //     type: Date,
    //     default: Date.now
    // },
    // updatedAt: {
    //     type: Date,
    //     default: Date.now
    // }

},
    { timestamps: true })

const productmodel = mongoose.model('ProductCreate', Productschema)

module.exports = productmodel
const mongoose = require('mongoose')

const Itemschema = mongoose.Schema({
    id: { type: Number, unique: true, required: true },
    quantityprice: { type: Number },
    productid: {
        type: mongoose.Schema.Types.ObjectId, // Reference to User model       
        ref: 'ProductCreate',
        required: true
    },
    orderid: {
        type: mongoose.Schema.Types.ObjectId, // Reference to User model       
        ref: 'Orderproduct',
        required: true
    },
})


const itemmodel = mongoose.model('Item-order', Itemschema)// create db name in moongoose


module.exports = itemmodel
const mongoose = require('mongoose')

const Orderschema = mongoose.Schema({
    id: { type: Number, unique: true, required: true },
    totalamount: { type: Number, required: true },
    status: {
        type: String,
        enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
        default: 'Pending'
    },
    // createdAt: {
    //     type: Date,
    //     default: Date.now
    // },
    // updatedAt: {
    //     type: Date,
    //     default: Date.now
    // },
    userid: {
        type: mongoose.Schema.Types.ObjectId, // Reference to User model       
        ref: 'Login',
        required: true
    },

},
    { timestamps: true })

const ordermodel = mongoose.model('Orderproduct', Orderschema)

module.exports = ordermodel
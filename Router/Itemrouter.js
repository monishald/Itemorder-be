const Express = require('express')
const itemmodel = require('../Models/Itemmodel')
const productmodel = require('../Models/Productmodel')
const ordermodel = require('../Models/Ordermodel')
const ItemRouter = Express.Router()
const Auth = require('../Middleware/Auth')


ItemRouter.post('/order-items', Auth, async (req, res) => {
    try {

        const { quantityprice, productName } = req.body
        console.log(quantityprice, productName)

        const lastuser = await itemmodel.findOne().sort({ id: -1 })
        const ids = lastuser ? lastuser.id + 1 : 1

        const productid = await productmodel.findOne({ proname: productName })
        console.log(productid)

        const orders = await ordermodel.find().populate('userid')
        console.log(orders)

        const order = orders.find(od => od.userid.email === req.session.login.email)
        console.log(order)

        if (!order) {
            return res.send({ success: false, message: "Orders not found" })

        }

        const orderitem = new itemmodel({
            id: ids,
            productid: productid._id,
            quantityprice: quantityprice,
            orderid: order._id

        })
        const saveitems = await orderitem.save()
        if (!saveitems) {
            return res.send({ success: false, message: "items not found" })

        }
        return res.send({ success: true, message: "Items found" })

    }
    catch (err) {
        console.log("Trouble err:", err)

    }

})
module.exports = ItemRouter
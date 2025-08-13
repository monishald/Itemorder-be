const Auth = require('../Middleware/Auth')
const Express = require('express')
const ordermodel = require('../Models/Ordermodel')
const OrderRouter = Express.Router()


OrderRouter.post('/create-order', Auth, async (req, res) => {
    try {
        const { totalamount, status } = req.body
        console.log(totalamount, status)

        const lastuser = await ordermodel.findOne().sort({ id: -1 })
        const ids = lastuser ? lastuser.id + 1 : 1

        const newproduct = new ordermodel({
            id: ids,
            userid: req.session.login.userid,
            totalamount: totalamount,
            status: status

        })


        const saveorder = await newproduct.save()
        if (saveorder) {

            return res.send({ sucess: true, message: 'Product created', data: saveorder })
        }
        else {
            return res.send({ sucess: false, message: 'Product not saved' })
        }

    }
    catch (err) {
        console.log("Trouble err:", err)

    }

})
OrderRouter.get('/get-order', async (req, res) => {
    try {


        const getorder = await ordermodel.find()

        if (!getorder) {
            return res.send({ sucess: false, message: "Data not found" })
        }
        return res.send({ sucess: true, message: 'Data has been get successfully', user: getorder })
    }
    catch (err) {
        console.log("Trouble err:", err)

    }
})

OrderRouter.get('/get-order/:id', async (req, res) => {
    try {
        const id = Number(req.params.id)
        console.log(id)

        if (!id) {
            return res.send({ sucess: false, message: 'Id not found' })
        }

        const orderid = await ordermodel.findOne({ id: id })


        if (!orderid) {
            return res.send({ success: false, message: 'User particular Id not fetch' })
        }


        return res.send({ success: true, message: 'Data has been get successfully', user: orderid })
    }
    catch (err) {
        console.log("Trouble err:", err)

    }
})
OrderRouter.get('/my-orders', Auth, async (req, res) => {
    try {

        const orders = await ordermodel.find().populate('userid');

        // console.log(orders)
        return res.send({ success: true, message: 'Data has been get successfully', user: orders })
    }
    catch (err) {
        console.log("Trouble err:", err)

    }
})
module.exports = OrderRouter


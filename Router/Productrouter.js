const Auth = require('../Middleware/Auth')
const Express = require('express')
const productmodel = require('../Models/Productmodel')
const CreateRouter = Express.Router()


CreateRouter.post('/create-product', Auth, async (req, res) => {
    try {

        const { userid, proname, price, description, stock, createdAt, updatedAt } = req.body

        console.log(proname, price, description, stock)

        const lastuser = await productmodel.findOne().sort({ id: -1 })
        const ids = lastuser ? lastuser.id + 1 : 1

        const newproduct = new productmodel({
            id: ids,
            userid: userid,
            proname: proname,
            price: price,
            description: description,
            stock: stock,
            createdAt: createdAt,
            updatedAt: updatedAt
        })

        const saveproduct = await newproduct.save()
        if (saveproduct) {

            return res.send({ sucess: true, message: 'Product created', data: saveproduct })
        }
        else {
            return res.send({ sucess: false, message: 'Product not saved' })
        }

    }
    catch (err) {
        console.log("Trouble err:", err)

    }
})

//update the data 

CreateRouter.post('/update-product/:userid', Auth, async (req, res) => {
    try {
        const id = Number(req.params.userid)
        console.log(id)

        const { proname, price, description, stock, createdAt, updatedAt } = req.body//req from the frontend

        console.log(proname, price, description, stock, createdAt, updatedAt)


        if (!proname || !price || !description || !stock) {
            return res.send({ sucess: false, message: 'Required fields required' })
        }
        const productid = await productmodel.findOne({ id: id })//checking with id

        if (!productid) {
            return res.send({ sucess: false, message: 'Product  Id not found' })
        }


        const Updateproduct = await productmodel.updateOne({ id: id },
            {
                $set:
                {
                    proname: proname,
                    price: price,
                    description: description,
                    stock: stock,
                    createdAt: createdAt,
                    updatedAt: updatedAt
                }
            }

        )

        if (Updateproduct.modifiedCount > 0) {//if update or not

            return res.send({ sucess: true, message: 'Update successfully', data: Updateproduct })
        }
        return res.send({ sucess: false, message: 'Update  not successfully' })

    }
    catch (err) {

        console.log("Trouble err:", err)

    }
})

//delete the data

CreateRouter.delete('/delete-product', Auth, async (req, res) => {

    try {
        const deleteproduct = await productmodel.deleteMany()

        if (deleteproduct) {//if update or not

            return res.send({ sucess: true, message: 'deleete successfully', data: deleteproduct })
        }
        return res.send({ sucess: false, message: 'deleete  not successfully' })
    }
    catch (err) {
        console.log("Trouble err:", err)
    }
})

CreateRouter.delete('/delete-product/:id', Auth, async (req, res) => {

    try {
        const id = Number(req.params.id);

        const deleteproduct = await productmodel.deleteOne({ id: id });

        if (deleteproduct.deletedCount > 0) {

            return res.send({ success: true, message: 'Delete successful', data: deleteproduct });
        }

        return res.send({ success: false, message: 'No user found to delete' });
    }
    catch (err) {
        console.log("Trouble err:", err);

    }
})
CreateRouter.get('/get-product', async (req, res) => {

    const getproduct = await productmodel.find()

    if (!getproduct) {
        return res.send({ sucess: false, message: "Data not found" })
    }
    return res.send({ sucess: true, message: 'Data has been get successfully', user: getproduct })

})

CreateRouter.get('/get-product/:id', async (req, res) => {

    const id = Number(req.params.id)
    console.log(id)

    if (!id) {
        return res.send({ sucess: false, message: 'Id not found' })
    }

    const productid = await productmodel.findOne({ id: id })


    if (!productid) {
        return res.send({ success: false, message: 'User particular Id not fetch' })
    }


    return res.send({ success: true, message: 'Data has been get successfully', user: productid })

})

module.exports = CreateRouter
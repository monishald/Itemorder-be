const Express = require('express')
const loginmodel = require('../Models/Loginmodel')
const UserRouter = Express.Router()
const Auth = require('../Middleware/Auth')


//create the data

UserRouter.post('/register', async (req, res) => {
    try {
        const { name, address, password, email } = req.body

        console.log(name, address, password, email)

        if (!address || !password || !name || !email) {

            return res.send({ success: false, message: "Login not successful" })
        }
        const lastuser = await loginmodel.findOne().sort({ id: -1 })
        const ids = lastuser ? lastuser.id + 1 : 1

        const newuser = new loginmodel({
            id: ids,
            address: address,
            password: password,
            name: name,
            email: email
        })

        const saveuser = await newuser.save()

        if (saveuser) {
            return res.send({ success: true, message: 'Register succesful' })
        }
        else {
            return res.send({ success: false, message: 'Not register' })
        }
    }
    catch (err) {
        console.log("Trouble err:", err)

    }
})

UserRouter.post('/login', async (req, res) => {
    try {
        const {  password,  email } = req.body
        console.log( password, email)

        const existingUser = await loginmodel.findOne({ email })
        const userId = existingUser._id;
        //    console.log(userId)
        console.log(existingUser)

        if (!existingUser) {

            return res.send({ success: false, message: "Login User not found" })
        }

        if (existingUser.password === password && existingUser.email === email) {
            req.session.login = {
                userid: userId,
                name: existingUser.name,
                email: existingUser.email

            }

            return res.send({ success: true, message: 'Login successful', data: req.session.login });
        }
        else {
            return res.send({ success: false, message: 'Invalid email or password' });
        }
    }
    catch (err) {
        console.log("Trouble err:", err)

    }

})

UserRouter.delete('/logout', Auth, async (req, res) => {
    try {
        if(req.session.login)
        {
            req.session.destroy((err)=>
            {
                if(err)
                {
                    return res.send({success:false,message:"Something went wrong"})
                }
                return res.send({ success: true, message: "Logout successfully" })
            })
        }

    }
    catch (err) {
        console.log("Trouble err:", err)

    }
})

module.exports = UserRouter
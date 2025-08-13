const Express = require('express')
require('dotenv').config()
const port = process.env.PORT
const db = process.env.MongoDB

const mongoose = require('mongoose')
console.log(db)

const session = require('express-session')
const Mongodbsession = require('connect-mongodb-session')(session)
const cors = require('cors')

const LoginRouter = require('./Router/Loginrouter')
const Productrouter = require('./Router/Productrouter')
const Orderrouter = require('./Router/Orderrouter')
const ItemRouter =require('./Router/Itemrouter')

//moongoose connect
mongoose.connect(db)
    .then(() => console.log("MongoDB connect successful"))
    .catch(err => console.log("Not connect:", err))


const app = Express() //express function in app
const store = new Mongodbsession({//session store
    uri: process.env.MongoDB,
    collection: 'Sessions-Demo'
})

app.use(Express.json())
app.use(Express.urlencoded({ extended: true }))

app.use(session({
    secret: process.env.SecretKey,
    saveUninitialized: false,
    resave: false,
    store: store,
    // cookie:
    // {
    //     httpOnly: true,
    //     secure: true,
    //     sameSite: 'none'
    // }
}))

app.use(cors({

    origin: ['http://localhost:3000'],
    credentials: true
}))


app.use(LoginRouter)
app.use(Productrouter)
app.use(Orderrouter)
app.use(ItemRouter)



app.listen(port, () => {
    console.log("Server is running", port);

})
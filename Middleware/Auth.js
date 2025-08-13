const loginmodel = require('../Models/Loginmodel')
const jwt = require('jsonwebtoken');

const Auth = async (req, res, next) => {
    try {
        // const authHeader = req.header('Authorization');

        // if (!authHeader) {
        //     return res.status(401).json({ success: false, message: 'Authorization header missing' });
        // }

        // const token = authHeader.replace('Bearer ', '');
        // const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // const user = await loginmodel.findById(decoded._id);

        if (!req.session.login) {
            return res.send({ success: false, message: "please login,try again" })
        }

        const fetchproduct = await loginmodel.findOne({ email: req.session.login.email })
        console.log(fetchproduct)

        if (!fetchproduct) {
            return res.send({ success: false, message: "User not found" })
        }
        // req.user = user
        next()
    }
    catch (err) {
        console.log("Trouble err:", err)
    }
}

module.exports = Auth
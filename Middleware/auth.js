const jwt = require('jsonwebtoken');

exports.auth = async (req, res, next) => {

    try {
        const token = req.headers["authtoken"]
        if (!token) {
            return res.status(401).send('No token, authorization denied')
        }
        const decoded = jwt.verify(token, 'jwtsecretkey')
        req.user = decoded.username
        next();
    } catch (error) {
        console.log(error)
        res.status(500).send('Token is not valid')
    }
}
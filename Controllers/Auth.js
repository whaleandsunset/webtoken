const User = require('../Models/Users')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

exports.register = async (req, res) => {

    try {
        // 1.checkUsername
        const { username, password } = req.body
        var user = await User.findOne({ username })
        if(user) {
            return res.send('Username already exists').status(400)
        }

        // 2.Encrypt password
        const salt = await bcrypt.genSalt(10)
        user = new User({
            username,
            password
        })
        user.password = await bcrypt.hash(password, salt)
        console.log(user)

        // 3.Save to database
        await user.save()

        res.send('User registered successfully')

    } catch (error) {

        res.status(500).json({ message: error.message })

    }

}

exports.login = async (req, res) => {

try {
        //1.checkUsername
        const { username, password } = req.body
        var user =  await User.findOneAndUpdate({ username }, { new: true })
        if(user) {
            const isMatch = await bcrypt.compare(password, user.password)
            if(!isMatch){
                return res.status(400).send('Invalid password')
            }

        //2.payload

            var payload = {
                username: user.username,
            //    password: user.password
            }

        //3.generate token

            jwt.sign(payload,'jwtsecretkey',{ expiresIn: 3600 },(err, token) => {
                if(err) throw err;
                res.json({ token,payload })
            })
        }else {
        res.status(400).send('User not found')
        }
} catch (error) {
            res.status(500).json({ message: error.message })
        }
}


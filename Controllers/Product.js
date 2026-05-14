// controllers/product.js
const Product = require('../Models/Product')

exports.read = async (req, res) => {

    try {

        const id = req.params.id

        const prducted = await Product.findOne({ _id: id }).exec();

        res.send(prducted)

    } catch (err) {

        console.log(err)

    }

}



exports.list = async (req, res) => {

    try {

        const producted = await Product.find({}).exec();

        res.send(producted)

    } catch (err) {

        console.log(err)

        res.status(500).send('Server error')

    }
}



exports.create = async (req, res) => {

    try {

        console.log(req.body)

        const producted = await Product(req.body).save()

        res.send(producted)

    } catch (err) {

        console.log(err)

        res.status(500).send('Server error')

    }
}   


exports.update = async (req, res) => {

    try {

        const id = req.params.id

        const producted = await Product
              .findByIdAndUpdate({ _id: id }, req.body, { new: true })
              .exec();

        res.send(producted)

    } catch (err) {

        console.log(err)

        res.status(500).send('Server error')

    }
}



exports.remove = async (req, res) => {

    try {
        
        const id = req.params.id

        const producted = await Product.findOneAndDelete({ _id: id }).exec();

        res.send(producted)

    } catch (err) {

        console.log(err)

        res.status(500).send('Server error')

    }
}

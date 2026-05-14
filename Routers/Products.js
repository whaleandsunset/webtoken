const express = require('express')
const router = express.Router()

//นำฟังก์ชัน read จาก controllers/product.js มาใช้
const { read, list, create, update, remove } = require('../Controllers/Product')

//middleware
const { auth } = require('../Middleware/auth')

router.get('/products', auth, list)
router.get('/products/:id', auth, read)
router.post('/products', auth, create)
router.put('/products/:id', auth, update)
router.delete('/products/:id', auth, remove)

module.exports = router
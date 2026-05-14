const express = require('express');
const morgan = require('morgan');
const  cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./Config/db');



//การใช้ fs เพื่ออ่านไฟล์ในโฟลเดอร์ routers
const { readdirSync } = require('fs');

const app = express();

connectDB();

app.use(morgan('dev'));
app.use(cors());
app.use(bodyParser.json({limit: '10mb'}));

//การใช้ fs เพื่ออ่านไฟล์ในโฟลเดอร์ routers
readdirSync('./routers').map((r)=> app.use('/api', require('./routers/' + r)));





app.listen(3000, () => console.log('Server is running on port 3000'));
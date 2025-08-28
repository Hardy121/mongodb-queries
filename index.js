const express = require('express');
const connectDB = require('./src/db/connectDb');
const app = express()
const cors = require('cors')

const PORT = 3100;  

app.use(cors())
 

connectDB().then(async (res) => {
    console.log('mongoDb connected');
    await app.listen(PORT, () => {
        console.log(`server is running on ${PORT}`)
    })
}).catch((err) => {
    console.log("🚀 ~ err:", err)
})
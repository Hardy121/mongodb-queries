const connectDB = require("../db/connectDb")

async function comparision() {

    const conn = await connectDB()

    // const response = await conn.collection('students').find({}).toArray()

    // ===================================  Equal to and Equal to ======================================== //

    // const response = await conn.collection('students').find({ age: { $eq : 21} }).toArray()

    // const response = await conn.collection('students').find({ age: { $ne: 21 } }).toArray()


    // ===================================  less then, less then to and greater then, greater then eaqul to ======================================== //

    // const response = await conn.collection('students').find({ age: { $lt: 21 } }).toArray()
    // const response = await conn.collection('students').find({ age: { $lte: 21 } }).toArray()
    // const response = await conn.collection('students').find({ age: { $gt: 21 } }).toArray()
    // const response = await conn.collection('students').find({ age: { $gte: 21 } }).toArray()


    // ===================================  in and not in ======================================== //

    // const response = await conn.collection('students').find({ age: { $in: [20, 23] } }).toArray()

    const response = await conn.collection('students').find({ age: { $nin: [20, 23] } }).toArray()



    console.log(response)
}

comparision()
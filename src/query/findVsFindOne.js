const connectDB = require("../db/connectDb");

async function find() {
    const conn = await connectDB();

    // const res = await conn.collection('students').find({name: "hardik"}).toArray()
    // const res = await conn.collection('students').find({name: "hardik"})


    // const res = await conn.collection('students').find({ name: "ok" }).toArray()  
    // ====== it will return []
    // const res = await conn.collection('students').findOne({name: "ok"})
    // ============== it will return null


    // const res = await conn.collection('students').find({}).limit(10).toArray()




    // conditions 

    // less then or less then equal to
    // const res = await conn.collection('students').find({ age: { $lte: 18 } }).toArray()

    // greaterthan 
    // const res = await conn.collection('students').find({ age: { $gte: 22 } }).toArray()

    const res = await conn.collection('students').find({ age: { $lte: 22, $gte: 20 } }).toArray()





    console.log(res)

}
find();
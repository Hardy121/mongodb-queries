const connectDB = require("../db/connectDb");
const mongoose = require('mongoose')

async function query() {
    const conn = await connectDB();

    // ======= updating fields/adding fields in existing document ======================================== //
    // const res = await conn.collection('users')
    //     .updateOne({ name: 'sachin bhau' }, { $set: { social: { comments: false, likes: true } } });


    // const res = await conn.collection('users').updateMany({}, { $set: { share: ['personal', 'private'] } })



    // ============ finding ================ //
    // const res = await conn.collection('users').find({ share: 'personal' })
    const res = await conn.collection('users').find({ 'social.likes': true }).toArray()
    console.log(res)
    await mongoose.disconnect();
}

query()
const connectDB = require("../db/connectDb");

async function Evaluation() {
    const connection = await connectDB();

    const REGEX = await connection.collection('students').find({ name: { $regex: /^am/ } }).toArray()

    const MODULE = await connection.collection('students').find({ age: { $lt: 19, $mod: [2, 0] } }).toArray()

    const SIZE = await connection.collection('students').findOne({ hobbies: { $size: 2 } })
    // IT APPLY ON ARRAY ONLY

    const ALL = await connection.collection('students').find({ hobbies: { $all: ['traveling', 'gym'] } }).toArray()
    // {hobbies : {$all :[ "walking", "reading"] }} this will find event if it is ["reading", "walking"]

    const SORT = await connection.collection('students').find({}).sort({ age: -1, name: -1 }).toArray()
    // 1 will sort in increasing - 1 will sort in decreasing
    // db.students.find({}).sort({ age: 1, name: 1 }) it will sort names from az


    const MAX = await connection.collection('students').updateMany({ name: { $regex: /^am/ } }, { $max: { age: 30 } })
    // make the value of given field to max value if the value is lower then given (30) then it will make it 30

    const MIN = await connection.collection('students').updateMany({ name: { $regex: /^am/ } }, { $min: { age: 25 } })
    // make the value of given field to min value if the value is more then given (25) then it will make it 25

    const MULTIPLY = await connection.collection('students').updateMany({ name: { $regex: /^am/ } }, { $mul: { age: 2 } })

    const UNSET = await connection.collection('students').updateMany(
        { name: { $regex: /^am/ } },
        { $unset: { hobbies: "" } })
    //  it will remove field from document


    // const RENAME = await connection.collection('students').updateMany({}, { $rename: { studentAge: "age" } })
    // db.students.updateMany({}, { $rename: { age: "studentAge" } }) rename the name of field


    const UPSERT = await connection.collection('students').updateOne({ name: "Golu" }, { $set: { age: 20 } }, { upsert: true })

    // db.students.updateOne({name : "Golu"}, {$set : {age : 24} }, {upsert : true}) if there is no document in collection named : "Golu" then upsert : true will add it

    const response = await connection.collection('students').find({ name: "Golu" }).toArray()
    console.log("🚀 ~ Evaluation ~ response:", response)


    // db.students.updateMany({ name: "rekha" }, { $max: { age: 40 } })

}
Evaluation()
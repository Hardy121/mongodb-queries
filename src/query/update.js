const connectDB = require("../db/connectDb")

async function update() {

    const connection = await connectDB();
    // await connection.collection("employee").updateMany({ 'experience.duration': { $lte: 1 } }, { $unset: { neglet: true } },)

    // ============== ELEM MATCH =========== \\
    const elemMatch = await connection.collection("employee").find({ experience: { $elemMatch: { duration: { $lte: 1 } } } }).toArray()
    // elemMatch will find nested object check all the objects which are in the array. it will check that is this  experience object have 1 year after that check otehr object and so on in all the document all the array

    const PUSH_FIRST_ONE = await connection.collection("employee").updateMany(
        { experience: { $elemMatch: { duration: { $lte: 1 } } } },
        { $set: { "experience.$.neglect": true } }
    )
    // it will update first object of array which matched and add neglect true
    // if we dont use (.) after $ then it will replce that field

    const PUSH_ALL_MATCH_OR_NOT_MATCH = await connection.collection("employee").updateMany(
        { experience: { $elemMatch: { duration: { $lte: 1 } } } },
        { $set: { "experience.$[].neglect": false } }
    )
    //  it will upadate all the object even if that particular object is matched with that condition or not

    const ONLY_MATCH_FIELD_ADD = await connection.collection("employee").updateMany(
        { experience: { $elemMatch: { duration: { $lte: 1 } } } },
        { $set: { "experience.$[e].neglect": true } },
        { arrayFilters: [{ "e.duration": { $lte: 1 } }] }
    )
    // change only those field which is true with condition all matched fields


    // db.employee.updateMany({ experience: { $elemMatch: { duration: { $lte: 1 } } } }, { $set: { 'experience.$[e].neglect': true } }, { arrayFilters: [{ "e.duration": { $lte: 1 } }] })

    // const PUSH = await connection.collection("employee").updateMany({ name: "arjun" }, { $push: { experience: { company: "tantheeta", duration: 1, neglect: true } } })
    // this will push given field without watching is there any same field or not


    // const ADD_TO_SET = await connection.collection("employee").updateMany({ name: "arjun" }, { $addToSet: { experience: { company: "tantheeta", duration: 1, neglect: true } } }) 
    // it will check is ther any field same if yes then it will not set

    // const PULL = await connection.collection("employee").updateMany({ name: "arjun" }, { $pull: { experience: { company: "tantheeta", duration: 1, neglect: true } } })
    // IT WILL REMOVE GIVEN FIELD


    const POP = await connection.collection("employee").updateMany({ name: "arjun" }, { $pop: { experience: -1 } })

    // in this -1 remove from the first index and 1 remove from the last index




    // const response = await connection.collection("employee").find({ name: "hardik" }).toArray()
    // console.log("🚀 ~ update ~ response:", response)


}

update()
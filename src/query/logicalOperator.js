const connectDB = require("../db/connectDb");

async function logicalOperator() {
    const connection = await connectDB();

    // ===================== OR and NOR ================================
    const OR = await connection.collection("students").find({ $or: [{ age: { $lt: 20 } }, { age: { $gt: 22 } }] }).toArray();

    const NOR = await connection.collection("students").find({ $nor: [{ age: { $lt: 20 } }, { age: { $gt: 22 } }] }).toArray();

    // ==================== And ======================================= //

    const AND = await connection.collection("students").find({ $and: [{ age: { $gt: 20 } }, { hobbies: "traveling" }] }).toArray();
    // the use of $and is cause if we have to use both key at the same time age: { $lt: 20 }, age: { $gt: 18 }  then json will consider which is at last but if we use $and: [{}, {}] this then both condition will work

    // Element query operetor

    // $exists
    // $type


    console.log("🚀 ~ logicalOperator ~ response:", response)
}
logicalOperator()
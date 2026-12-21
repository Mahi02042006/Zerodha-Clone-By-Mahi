// // const {Schema} = require('mongoose');

// // const HoldingsSchema = new Schema({
// //     name: String,
// //     qty: Number,
// //     avg: Number,
// //     price: Number,
// //     net: String,
// //     day: String,
// // });
// // module.exports = { HoldingsSchema };


// const { Schema } = require("mongoose");

// const HoldingsSchema = new Schema({
//     userId: {
//         type: Schema.Types.ObjectId,
//         ref: "User",
//         required: true,
//         index: true,
//     },
//     name: {
//         type: String,
//         required: true,
//     },
//     qty: Number,
//     avg: Number,
//     price: Number,
//     net: String,
//     day: String,
// });

// module.exports = { HoldingsSchema };
const { Schema } = require("mongoose");

const HoldingsSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    name: String,
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,
});

module.exports = { HoldingsSchema };
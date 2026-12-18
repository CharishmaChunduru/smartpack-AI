
const mongoose = require("mongoose");

const packagingSchema = new mongoose.Schema({

    product: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    quantity: {
        type: Number,
        required: true
    },

    description: String,

    moisture: String,
    oxygen: String,
    light: String,
    fat: String,

    storage: String,
    shelfLife: String,
    preference: String,

    material: String,
    alternative: String,
    reason: String,
    properties: String,

    costPerUnit: Number,
    costCurrency: {
        type: String,
        default: "INR"
    },

    totalCost: Number

}, { timestamps: true });

module.exports = mongoose.model(
    "Packaging",
    packagingSchema
);

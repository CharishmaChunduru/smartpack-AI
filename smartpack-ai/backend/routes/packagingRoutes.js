
const express = require("express");
const router = express.Router();

const Packaging = require("../models/packaging");

// SAVE recommendation
router.post("/", async (req, res) => {
    try {

        const {
            product,
            category,
            quantity,
            description,
            moisture,
            oxygen,
            light,
            fat,
            storage,
            shelfLife,
            preference,
            material,
            alternative,
            reason,
            properties,
            costPerUnit,
            costCurrency,
            totalCost
        } = req.body;

        const newPackaging = new Packaging({
            product,
            category,
            quantity,
            description,
            moisture,
            oxygen,
            light,
            fat,
            storage,
            shelfLife,
            preference,
            material,
            alternative,
            reason,
            properties,
            costPerUnit,
            costCurrency,
            totalCost
        });

        const savedData = await newPackaging.save();

        res.status(201).json({
            message: "Recommendation saved successfully!",
            data: savedData
        });

    } catch (error) {

        res.status(500).json({
            message: "Error saving recommendation",
            error: error.message
        });

    }
});


// GET all recommendations
router.get("/", async (req, res) => {
    try {

        const records = await Packaging.find().sort({
            createdAt: -1
        });

        res.status(200).json(records);

    } catch (error) {

        res.status(500).json({
            message: "Error retrieving recommendations",
            error: error.message
        });

    }
});


// DELETE recommendation
router.delete("/:id", async (req, res) => {
    try {

        const deleted = await Packaging.findByIdAndDelete(
            req.params.id
        );

        if (!deleted) {
            return res.status(404).json({
                message: "Recommendation not found"
            });
        }

        res.status(200).json({
            message: "Recommendation deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: "Error deleting recommendation",
            error: error.message
        });

    }
});

module.exports = router;

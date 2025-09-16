import foodModel from "../models/foodModel.js";
// IMPROVEMENT: Use the promise-based version of fs for cleaner async/await
import fs from 'fs/promises'; 

// add food item (This function was already great, no changes needed)
const addFood = async (req, res) => {
    try {
        const { name, description, price, category } = req.body;

        if (!name || !description || !price || !category) {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }

        if (!req.file) {
            return res.status(400).json({ success: false, message: "Image file is required (field name: image)" });
        }

        const imageFilename = req.file.filename;

        const numericPrice = Number(price);
        if (Number.isNaN(numericPrice)) {
            return res.status(400).json({ success: false, message: "Price must be a number" });
        }

        const food = new foodModel({
            name,
            description,
            price: numericPrice,
            category,
            image: imageFilename
        });

        await food.save();
        return res.json({ success: true, message: "Food Added" });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: error.message || "Error" });
    }
};

// list food items
const listFood = async (req, res) => {
    try {
        // FIX: Corrected typo from foodModell to foodModel
        const foods = await foodModel.find({});
        res.json({ success: true, data: foods });
    } catch (error) {
        console.log(error);
       
        res.status(500).json({ success: false, message: "Error fetching food list" });
    }
};


const removeFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body.id);

        
        if (!food) {
            return res.status(404).json({ success: false, message: "Food item not found" });
        }

        
        await fs.unlink(`uploads/${food.image}`);

        await foodModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Food Removed" });
    } catch (error) {
        console.log(error);
        
        res.status(500).json({ success: false, message: "Error removing food item" });
    }
};

export { addFood, listFood, removeFood };
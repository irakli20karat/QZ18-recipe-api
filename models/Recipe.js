const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category'
    },
    ingredients: {
        type: [
            {
                name: String,
                amount: Number,
                unit: String
            }
        ]
    },
    steps: [String],
    cookingTime: Number,
    servings: {
        type: Number,
        default: 4
    },
    difficulty: {
        type: String,
        enum: ["easy", "medium", "hard"]
    },
    isVegetarian: {
        type: Boolean,
        default: false
    },
    rating: {
        type: Number,
        min: 1,
        max: 5
    }
}, { timestamps: true });

const Recipe = mongoose.model('Recipe', recipeSchema);

module.exports = { Recipe };
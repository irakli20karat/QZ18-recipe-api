const express = require('express');
const { Recipe } = require('../models/Recipe')
const app = express();

const createRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.create(req.body);
        res.status(201).json({ recipe });
    } catch (error) {
        res.status(500).json({ error });
    }
}

const getAllRecipes = async (req, res) => {
    try {
        let { difficulty, isVegetarian, category, sort, order, page = 1, limit = 10 } = req.query;
        let filter = {};
        if (difficulty) filter.difficulty = difficulty;
        if (isVegetarian !== undefined) filter.isVegetarian = isVegetarian === 'true';
        if (category) filter.category = category;

        let sortOption = {};
        if (sort) {
            sortOption[sort] = order === 'asc' ? 1 : -1;
        }
        page = +page;
        limit = +limit;
        const skip = (page - 1) * limit;

        const recipe = await Recipe.find(filter)
            .sort(sortOption)
            .skip(skip)
            .limit(limit);

        res.status(200).json({ recipe });
    } catch (error) {
        res.status(500).json({ error });
    }
}

const getRecipeById = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id).populate('category');
        if (recipe == null) {
            res.status(404).json()
            return;
        }
        res.status(200).json({ recipe });
    } catch (error) {
        res.status(500).json({ error });
    }
}

const updateRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, { runValidators: true, new: true });
        res.status(200).json({ recipe });
    } catch (error) {
        res.status(500).json({ error });
    }
}

const deleteRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findByIdAndDelete(req.params.id);
        res.status(200).json({ recipe });
    } catch (error) {
        res.status(500).json({ error });
    }
}

module.exports = { createRecipe, getAllRecipes, getRecipeById, updateRecipe, deleteRecipe };
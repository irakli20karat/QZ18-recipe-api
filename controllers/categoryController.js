const express = require('express');
const { Category } = require('../models/Category')
const app = express();

const createCategory = async (req, res) => {
    try {
        const category = await Category.create(req.body);
        res.status(201).json({ category });
    } catch (error) {
        res.status(500).json({ error });
    }
}

const getAllCategories = async (req, res) => {
    try {
        const category = await Category.find();
        res.status(200).json({ category });
    } catch (error) {
        res.status(500).json({ error });
    }
}

const getCategoryById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);
        if (category == null) {
            res.status(404).json()
            return;
        }
        res.status(200).json({ category });
    } catch (error) {
        res.status(500).json({ error });
    }
}

const updateCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndUpdate(req.params.id, req.body, { runValidators: true, new: true });
        res.status(200).json({ category });
    } catch (error) {
        res.status(500).json({ error });
    }
}

const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.id);
        res.status(200).json({ category });
    } catch (error) {
        res.status(500).json({ error });
    }
}

module.exports = { createCategory, getAllCategories, getCategoryById, updateCategory, deleteCategory };
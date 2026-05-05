const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        unique: true,
        required: true
    },
    slug: {
        type: String,
        unique: true,
    },
    description: String,
}, { timestamps: true });

categorySchema.pre('save', async function () {
    try {
        this.slug = this.name.trim().toLowerCase().replace(/\s+/g, '-');
    } catch (error) {
        throw error;
    }
});

const Category = mongoose.model('Category', categorySchema);

module.exports = { Category };
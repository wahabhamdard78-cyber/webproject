const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET ALL
router.get('/', async(req, res) => {
    const products = await Product.find();
    res.render('products/index', { products });
});

// CREATE PAGE
router.get('/create', (req, res) => {
    res.render('products/create');
});

// CREATE PRODUCT
router.post('/', async(req, res) => {
    await Product.create({
        name: req.body.name,
        price: req.body.price,
        category: req.body.category,
        stock: req.body.stock,
        image: req.body.image || ''
    });

    res.redirect('/products');
});

// EDIT PAGE
router.get('/edit/:id', async(req, res) => {
    const product = await Product.findById(req.params.id);
    res.render('products/edit', { product });
});

// UPDATE
router.put('/:id', async(req, res) => {
    await Product.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/products');
});

// DELETE
router.delete('/:id', async(req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.redirect('/products');
});

module.exports = router;
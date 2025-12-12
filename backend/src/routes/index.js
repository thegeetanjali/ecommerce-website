const express = require('express');
const router = express.Router();

// Import route files
const productRoutes = require('./products');
const authRoutes = require('./auth');
const userRoutes = require('./users');
const reviewRoutes = require('./reviews');
const orderRoutes = require('./orders');

// Mount routers
router.use('/products', productRoutes);
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/reviews', reviewRoutes);
router.use('/orders', orderRoutes);

module.exports = router;

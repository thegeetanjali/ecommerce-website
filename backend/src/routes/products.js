const express = require('express');
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  productPhotoUpload,
} = require('../controllers/products');

const { protect, authorize } = require('../middleware/auth');
const advancedResults = require('../middleware/advancedResults');
const Product = require('../models/Product');

const router = express.Router({ mergeParams: true });

router
  .route('/')
  .get(
    advancedResults(Product, {
      path: 'reviews',
      select: 'title text rating',
    }),
    getProducts
  )
  .post(protect, authorize('admin'), createProduct);

router
  .route('/:id')
  .get(getProduct)
  .put(protect, authorize('admin'), updateProduct)
  .delete(protect, authorize('admin'), deleteProduct);

router.route('/:id/photo').put(protect, authorize('admin'), productPhotoUpload);

module.exports = router;

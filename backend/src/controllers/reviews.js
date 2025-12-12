const Review = require('../models/Review');
const Product = require('../models/Product');
const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');

// @desc    Get reviews
// @route   GET /api/v1/reviews
// @route   GET /api/v1/products/:productId/reviews
// @access  Public
exports.getReviews = asyncHandler(async (req, res, next) => {
  if (req.params.productId) {
    // Get reviews for a specific product
    const reviews = await Review.findByProductId(req.params.productId);
    
    // Get product details
    const product = await Product.findById(req.params.productId);
    
    if (!product) {
      return next(
        new ErrorResponse(`No product with the id of ${req.params.productId}`, 404)
      );
    }

    return res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } else {
    // Get all reviews
    const reviews = await Review.findAll();
    
    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  }
});

// @desc    Get single review
// @route   GET /api/v1/reviews/:id
// @access  Public
exports.getReview = asyncHandler(async (req, res, next) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    return next(
      new ErrorResponse(`No review found with the id of ${req.params.id}`, 404)
    );
  }
  
  // Get product details
  const product = await Product.findById(review.product);
  
  // Add product name and description to the review
  const reviewWithProduct = {
    ...review,
    product: {
      _id: product.id,
      name: product.name,
      description: product.description
    }
  };

  res.status(200).json({
    success: true,
    data: reviewWithProduct,
  });
});

// @desc    Add review
// @route   POST /api/v1/products/:productId/reviews
// @access  Private
exports.addReview = asyncHandler(async (req, res, next) => {
  // Check if product exists
  const product = await Product.findById(req.params.productId);
  if (!product) {
    return next(
      new ErrorResponse(
        `No product with the id of ${req.params.productId}`,
        404
      )
    );
  }
  
  // Check if user already reviewed this product
  const existingReview = await Review.findByProductIdAndUserId(
    req.params.productId,
    req.user.id
  );
  
  if (existingReview.length > 0) {
    return next(
      new ErrorResponse('You have already reviewed this product', 400)
    );
  }
  
  // Create review
  const reviewData = {
    ...req.body,
    product: req.params.productId,
    user: req.user.id,
    name: req.user.name
  };
  
  const review = await Review.create(reviewData);

  res.status(201).json({
    success: true,
    data: review,
  });
});

// @desc    Update review
// @route   PUT /api/v1/reviews/:id
// @access  Private
exports.updateReview = asyncHandler(async (req, res, next) => {
  let review = await Review.findById(req.params.id);

  if (!review) {
    return next(
      new ErrorResponse(`No review with the id of ${req.params.id}`, 404)
    );
  }

  // Make sure review belongs to user or user is admin
  if (review.user !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized to update this review', 401));
  }

  // Update review
  const updateData = {
    ...req.body,
    updatedAt: new Date().toISOString()
  };
  
  review = await Review.findByIdAndUpdate(req.params.id, updateData);

  res.status(200).json({
    success: true,
    data: review,
  });
});

// @desc    Delete review
// @route   DELETE /api/v1/reviews/:id
// @access  Private
exports.deleteReview = asyncHandler(async (req, res, next) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    return next(
      new ErrorResponse(`No review with the id of ${req.params.id}`, 404)
    );
  }

  // Make sure review belongs to user or user is admin
  if (review.user !== req.user.id && req.user.role !== 'admin') {
    return next(new ErrorResponse('Not authorized to delete this review', 401));
  }

  await Review.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    data: {},
  });
});

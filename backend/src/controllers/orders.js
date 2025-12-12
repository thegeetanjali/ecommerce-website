const Order = require('../models/Order');
const Product = require('../models/Product');
const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
exports.addOrderItems = asyncHandler(async (req, res, next) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  } = req.body;

  if (!orderItems || orderItems.length === 0) {
    return next(new ErrorResponse('No order items', 400));
  }

  // Verify all products in the order exist and have sufficient stock
  for (const item of orderItems) {
    const product = await Product.findById(item.product);
    
    if (!product) {
      return next(new ErrorResponse(`Product not found: ${item.product}`, 404));
    }
    
    if (product.countInStock < item.qty) {
      return next(
        new ErrorResponse(
          `Not enough stock for product: ${product.name}. Only ${product.countInStock} available`,
          400
        )
      );
    }
  }

  // Create order
  const orderData = {
    orderItems: orderItems.map(item => ({
      ...item,
      product: item.product
    })),
    user: req.user.id,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  };

  const order = await Order.create(orderData);

  // Update product counts in stock
  await Promise.all(
    order.orderItems.map(async item => {
      const product = await Product.findById(item.product);
      if (product) {
        product.countInStock -= item.qty;
        await Product.findByIdAndUpdate(product.id, { 
          countInStock: product.countInStock 
        });
      }
    })
  );

  res.status(201).json({
    success: true,
    data: order
  });
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
exports.getOrderById = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id);
  
  if (!order) {
    return next(new ErrorResponse('Order not found', 404));
  }
  
  // Make sure user is order owner or admin
  if (order.user !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse('Not authorized to view this order', 401)
    );
  }
  
  // Get user details
  const user = await User.findById(order.user);
  
  const orderWithUser = {
    ...order,
    user: {
      _id: user.id,
      name: user.name,
      email: user.email
    }
  };

  res.status(200).json({
    success: true,
    data: orderWithUser
  });
});

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
// @access  Private
exports.updateOrderToPaid = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id);
  
  if (!order) {
    return next(new ErrorResponse('Order not found', 404));
  }
  
  // Make sure user is order owner or admin
  if (order.user !== req.user.id && req.user.role !== 'admin') {
    return next(
      new ErrorResponse('Not authorized to update this order', 401)
    );
  }
  
  const updateData = {
    isPaid: true,
    paidAt: new Date().toISOString(),
    paymentResult: {
      id: req.body.id,
      status: req.body.status,
      update_time: req.body.update_time || new Date().toISOString(),
      email_address: req.body.email_address || req.user.email,
    },
    updatedAt: new Date().toISOString()
  };
  
  const updatedOrder = await Order.findByIdAndUpdate(order.id, updateData);
  
  res.status(200).json({
    success: true,
    data: updatedOrder
  });
});

// @desc    Update order to delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
exports.updateOrderToDelivered = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id);
  
  if (!order) {
    return next(new ErrorResponse('Order not found', 404));
  }
  
  const updateData = {
    isDelivered: true,
    deliveredAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  const updatedOrder = await Order.findByIdAndUpdate(order.id, updateData);
  
  res.status(200).json({
    success: true,
    data: updatedOrder
  });
});

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
exports.getMyOrders = asyncHandler(async (req, res, next) => {
  const orders = await Order.findByUserId(req.user.id);
  
  res.status(200).json({
    success: true,
    count: orders.length,
    data: orders
  });
});

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
exports.getOrders = asyncHandler(async (req, res, next) => {
  const orders = await Order.findAll();
  
  // Get user details for each order
  const ordersWithUsers = await Promise.all(
    orders.map(async order => {
      const user = await User.findById(order.user);
      return {
        ...order,
        user: {
          _id: user.id,
          name: user.name,
          email: user.email
        }
      };
    })
  );
  
  res.status(200).json({
    success: true,
    count: ordersWithUsers.length,
    data: ordersWithUsers
  });
});

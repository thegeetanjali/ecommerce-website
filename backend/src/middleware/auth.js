const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ErrorResponse = require('../utils/errorResponse');

// Protect routes
exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    // Set token from Bearer token in header
    token = req.headers.authorization.split(' ')[1];
  } 
  // Set token from cookie
  else if (req.cookies.token) {
    token = req.cookies.token;
  }

  // Make sure token exists
  if (!token) {
    return next(new ErrorResponse('Not authorized to access this route', 401));
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user from the database
    const user = await User.findById(decoded.id);
    
    if (!user) {
      return next(new ErrorResponse('No user found with this id', 404));
    }
    
    // Add user to request object
    req.user = user;
    next();
  } catch (err) {
    console.error('Error in protect middleware:', err);
    return next(new ErrorResponse('Not authorized to access this route', 401));
  }
};

// Grant access to specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ErrorResponse(
          `User role ${req.user.role} is not authorized to access this route`,
          403
        )
      );
    }
    next();
  };
};

// Check if user is the owner of the resource or admin
exports.ownerOrAdmin = (model, paramName = 'id') => {
  return async (req, res, next) => {
    try {
      const resourceId = req.params[paramName];
      const resource = await model.findById(resourceId);
      
      if (!resource) {
        return next(
          new ErrorResponse('Resource not found', 404)
        );
      }
      
      // Check if user is admin or the owner of the resource
      if (req.user.role !== 'admin' && resource.user.toString() !== req.user.id) {
        return next(
          new ErrorResponse('Not authorized to update this resource', 401)
        );
      }
      
      next();
    } catch (err) {
      console.error('Error in ownerOrAdmin middleware:', err);
      return next(new ErrorResponse('Server error', 500));
    }
  };
};

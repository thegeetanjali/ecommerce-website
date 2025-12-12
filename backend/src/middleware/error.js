const ErrorResponse = require('../utils/errorResponse');

const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log to console for dev
  console.error('Error Stack:', err.stack);
  console.error('Error Details:', {
    name: err.name,
    code: err.code,
    message: err.message,
    ...(err.errors && { errors: err.errors }),
  });

  // Handle Firestore errors
  switch (err.code) {
    case 'not-found':
    case 404:
      error = new ErrorResponse('Resource not found', 404);
      break;
      
    case 'permission-denied':
    case 403:
      error = new ErrorResponse('Not authorized to access this resource', 403);
      break;
      
    case 'invalid-argument':
    case 'invalid-email':
    case 'invalid-password':
      error = new ErrorResponse('Invalid data provided', 400);
      break;
      
    case 'already-exists':
      error = new ErrorResponse('Resource already exists', 409);
      break;
      
    case 'unauthenticated':
      error = new ErrorResponse('Authentication required', 401);
      break;
      
    case 'resource-exhausted':
      error = new ErrorResponse('Too many requests, please try again later', 429);
      break;
      
    case 'failed-precondition':
      error = new ErrorResponse('Operation was rejected', 400);
      break;
      
    case 'aborted':
      error = new ErrorResponse('Operation was aborted', 409);
      break;
      
    case 'out-of-range':
      error = new ErrorResponse('Operation was attempted past the valid range', 400);
      break;
      
    case 'unimplemented':
      error = new ErrorResponse('Operation is not implemented', 501);
      break;
      
    case 'internal':
      error = new ErrorResponse('Internal server error', 500);
      break;
      
    case 'unavailable':
      error = new ErrorResponse('Service unavailable', 503);
      break;
      
    case 'data-loss':
      error = new ErrorResponse('Unrecoverable data loss or corruption', 500);
      break;
  }
  
  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    error = new ErrorResponse('Not authorized', 401);
  } else if (err.name === 'TokenExpiredError') {
    error = new ErrorResponse('Token has expired', 401);
  }

  // Handle validation errors
  if (err.name === 'ValidationError' || err.errors) {
    const message = Object.values(err.errors || {}).map(val => val.message || val).join('. ');
    error = new ErrorResponse(message, 400);
  }

  // Handle custom errors
  if (!error.statusCode) {
    // Default to 500 server error
    error.statusCode = 500;
    error.message = error.message || 'Server Error';
  }

  // Send error response
  res.status(error.statusCode).json({
    success: false,
    error: process.env.NODE_ENV === 'development' 
      ? error.message 
      : error.statusCode >= 500 ? 'Server Error' : error.message,
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
  });
};

module.exports = errorHandler;

const { db } = require('../config/firebase');
const Product = require('./Product');

class Review {
  constructor({
    id,
    title,
    text,
    rating,
    product,
    user,
    createdAt = new Date().toISOString(),
    updatedAt = new Date().toISOString()
  }) {
    this.id = id;
    this.title = title;
    this.text = text;
    this.rating = rating;
    this.product = product;
    this.user = user;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static collection = db.collection('reviews');

  // Create review
  static async create(reviewData) {
    // Check if user already reviewed this product
    const existingReview = await this.collection
      .where('product', '==', reviewData.product)
      .where('user', '==', reviewData.user)
      .limit(1)
      .get();

    if (!existingReview.empty) {
      throw new Error('You have already reviewed this product');
    }

    const reviewRef = await this.collection.add({
      ...reviewData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    
    const reviewDoc = await reviewRef.get();
    const review = new Review({ id: reviewRef.id, ...reviewDoc.data() });
    
    // Update product rating
    await this.updateProductRating(review.product);
    
    return review;
  }

  // Find review by ID
  static async findById(id) {
    const reviewDoc = await this.collection.doc(id).get();
    if (!reviewDoc.exists) {
      return null;
    }
    return new Review({ id: reviewDoc.id, ...reviewDoc.data() });
  }

  // Find reviews by product ID
  static async findByProductId(productId) {
    const snapshot = await this.collection
      .where('product', '==', productId)
      .get();
      
    return snapshot.docs.map(doc => new Review({ id: doc.id, ...doc.data() }));
  }

  // Find reviews by user ID
  static async findByUserId(userId) {
    const snapshot = await this.collection
      .where('user', '==', userId)
      .get();
      
    return snapshot.docs.map(doc => new Review({ id: doc.id, ...doc.data() }));
  }
  
  // Find review by product ID and user ID
  static async findByProductIdAndUserId(productId, userId) {
    const snapshot = await this.collection
      .where('product', '==', productId)
      .where('user', '==', userId)
      .get();
      
    return snapshot.docs.map(doc => new Review({ id: doc.id, ...doc.data() }));
  }

  // Update review
  static async findByIdAndUpdate(id, updateData) {
    const reviewRef = this.collection.doc(id);
    await reviewRef.update({
      ...updateData,
      updatedAt: new Date().toISOString()
    });
    
    const updatedDoc = await reviewRef.get();
    const review = new Review({ id: updatedDoc.id, ...updatedDoc.data() });
    
    // Update product rating
    await this.updateProductRating(review.product);
    
    return review;
  }

  // Delete review
  static async findByIdAndDelete(id) {
    const reviewRef = this.collection.doc(id);
    const reviewDoc = await reviewRef.get();
    
    if (!reviewDoc.exists) {
      return null;
    }
    
    const review = new Review({ id: reviewDoc.id, ...reviewDoc.data() });
    
    await reviewRef.delete();
    
    // Update product rating
    await this.updateProductRating(review.product);
    
    return review;
  }

  // Update product's average rating
  static async updateProductRating(productId) {
    const reviews = await this.findByProductId(productId);
    
    if (reviews.length === 0) {
      await Product.findByIdAndUpdate(productId, {
        rating: 0,
        numReviews: 0
      });
      return;
    }
    
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    const averageRating = totalRating / reviews.length;
    
    await Product.findByIdAndUpdate(productId, {
      rating: averageRating,
      numReviews: reviews.length
    });
  }
}

module.exports = Review;

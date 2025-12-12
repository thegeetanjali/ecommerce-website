import { expect } from 'chai';
import { db } from '../config/firebase';
import User from '../models/User';
import Product from '../models/Product';
import Order from '../models/Order';
import Review from '../models/Review';

describe('Firebase Models', () => {
  // Test data
  const testUser = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123',
    role: 'user'
  };

  const testProduct = {
    name: 'Test Product',
    description: 'A test product',
    price: 99.99,
    category: 'Test',
    brand: 'Test Brand',
    countInStock: 10
  };

  // Clean up test data
  afterEach(async () => {
    // Clean up test data after each test
    const users = await User.collection.where('email', '==', 'test@example.com').get();
    const batch = db.batch();
    users.docs.forEach(doc => batch.delete(doc.ref));
    await batch.commit();
  });

  describe('User Model', () => {
    it('should create a new user', async () => {
      const user = await User.create(testUser);
      expect(user).to.have.property('id');
      expect(user.email).to.equal(testUser.email);
    });

    it('should find user by email', async () => {
      const createdUser = await User.create(testUser);
      const foundUser = await User.findOne({ email: testUser.email });
      expect(foundUser).to.not.be.null;
      expect(foundUser.email).to.equal(testUser.email);
    });
  });

  describe('Product Model', () => {
    it('should create a new product', async () => {
      const product = await Product.create(testProduct);
      expect(product).to.have.property('id');
      expect(product.name).to.equal(testProduct.name);
    });

    it('should find product by ID', async () => {
      const createdProduct = await Product.create(testProduct);
      const foundProduct = await Product.findById(createdProduct.id);
      expect(foundProduct).to.not.be.null;
      expect(foundProduct.name).to.equal(testProduct.name);
    });
  });

  describe('Order Model', () => {
    let user, product;

    before(async () => {
      // Create test user and product
      user = await User.create(testUser);
      product = await Product.create(testProduct);
    });

    it('should create a new order', async () => {
      const orderData = {
        user: user.id,
        orderItems: [
          {
            product: product.id,
            name: product.name,
            qty: 1,
            price: product.price,
            image: '/images/sample.jpg'
          }
        ],
        shippingAddress: {
          address: '123 Test St',
          city: 'Test City',
          postalCode: '12345',
          country: 'Test Country'
        },
        paymentMethod: 'PayPal',
        itemsPrice: 99.99,
        taxPrice: 8.00,
        shippingPrice: 10.00,
        totalPrice: 117.99
      };

      const order = await Order.create(orderData);
      expect(order).to.have.property('id');
      expect(order.orderItems).to.have.lengthOf(1);
      expect(order.orderItems[0].product).to.equal(product.id);
    });
  });

  describe('Review Model', () => {
    let user, product;

    before(async () => {
      // Create test user and product
      user = await User.create(testUser);
      product = await Product.create(testProduct);
    });

    it('should create a new review', async () => {
      const reviewData = {
        title: 'Great product!',
        comment: 'Works as expected',
        rating: 5,
        product: product.id,
        user: user.id,
        name: user.name
      };

      const review = await Review.create(reviewData);
      expect(review).to.have.property('id');
      expect(review.rating).to.equal(5);
      
      // Verify the product rating was updated
      const updatedProduct = await Product.findById(product.id);
      expect(updatedProduct.rating).to.be.a('number');
    });
  });
});

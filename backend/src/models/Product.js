const { db } = require('../config/firebase');

class Product {
  constructor({
    id,
    name,
    price,
    description,
    image = 'no-photo.jpg',
    category,
    countInStock,
    rating = 0,
    numReviews = 0,
    createdAt = new Date().toISOString(),
    updatedAt = new Date().toISOString()
  }) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.description = description;
    this.image = image;
    this.category = category;
    this.countInStock = countInStock;
    this.rating = rating;
    this.numReviews = numReviews;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static collection = db.collection('products');

  static async create(productData) {
    const productRef = await this.collection.add({
      ...productData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    
    const productDoc = await productRef.get();
    return new Product({ id: productRef.id, ...productDoc.data() });
  }

  static async findById(id) {
    const productDoc = await this.collection.doc(id).get();
    if (!productDoc.exists) {
      return null;
    }
    return new Product({ id: productDoc.id, ...productDoc.data() });
  }

  static async findAll(filters = {}) {
    let query = this.collection;
    
    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      query = query.where(key, '==', value);
    });
    
    const snapshot = await query.get();
    return snapshot.docs.map(doc => new Product({ id: doc.id, ...doc.data() }));
  }

  static async findByIdAndUpdate(id, updateData) {
    const productRef = this.collection.doc(id);
    await productRef.update({
      ...updateData,
      updatedAt: new Date().toISOString()
    });
    
    const updatedDoc = await productRef.get();
    return new Product({ id: updatedDoc.id, ...updatedDoc.data() });
  }

  static async findByIdAndDelete(id) {
    const productRef = this.collection.doc(id);
    const productDoc = await productRef.get();
    
    if (!productDoc.exists) {
      return null;
    }
    
    await productRef.delete();
    return new Product({ id: productDoc.id, ...productDoc.data() });
  }
}

module.exports = Product;

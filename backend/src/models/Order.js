const { db } = require('../config/firebase');

class Order {
  constructor({
    id,
    user,
    orderItems = [],
    shippingAddress,
    paymentMethod,
    paymentResult = null,
    itemsPrice = 0,
    taxPrice = 0,
    shippingPrice = 0,
    totalPrice = 0,
    isPaid = false,
    paidAt = null,
    isDelivered = false,
    deliveredAt = null,
    createdAt = new Date().toISOString(),
    updatedAt = new Date().toISOString()
  }) {
    this.id = id;
    this.user = user;
    this.orderItems = orderItems;
    this.shippingAddress = shippingAddress;
    this.paymentMethod = paymentMethod;
    this.paymentResult = paymentResult;
    this.itemsPrice = itemsPrice;
    this.taxPrice = taxPrice;
    this.shippingPrice = shippingPrice;
    this.totalPrice = totalPrice;
    this.isPaid = isPaid;
    this.paidAt = paidAt;
    this.isDelivered = isDelivered;
    this.deliveredAt = deliveredAt;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static collection = db.collection('orders');

  // Create order
  static async create(orderData) {
    const orderRef = await this.collection.add({
      ...orderData,
      isPaid: false,
      isDelivered: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    
    const orderDoc = await orderRef.get();
    return new Order({ id: orderRef.id, ...orderDoc.data() });
  }

  // Find order by ID
  static async findById(id) {
    const orderDoc = await this.collection.doc(id).get();
    if (!orderDoc.exists) {
      return null;
    }
    return new Order({ id: orderDoc.id, ...orderDoc.data() });
  }

  // Find orders by user ID
  static async findByUserId(userId) {
    const snapshot = await this.collection.where('user', '==', userId).get();
    if (snapshot.empty) {
      return [];
    }
    return snapshot.docs.map(doc => new Order({ id: doc.id, ...doc.data() }));
  }

  // Find all orders
  static async findAll() {
    const snapshot = await this.collection.get();
    return snapshot.docs.map(doc => new Order({ id: doc.id, ...doc.data() }));
  }
  
  // Find orders by user ID
  static async findByUserId(userId) {
    const snapshot = await this.collection
      .where('user', '==', userId)
      .orderBy('createdAt', 'desc')
      .get();
      
    return snapshot.docs.map(doc => new Order({ id: doc.id, ...doc.data() }));
  }

  // Update order
  static async findByIdAndUpdate(id, updateData) {
    const orderRef = this.collection.doc(id);
    await orderRef.update({
      ...updateData,
      updatedAt: new Date().toISOString()
    });
    
    const updatedDoc = await orderRef.get();
    return new Order({ id: updatedDoc.id, ...updatedDoc.data() });
  }

  // Update order to paid
  static async updateToPaid(id, paymentResult) {
    const orderRef = this.collection.doc(id);
    await orderRef.update({
      isPaid: true,
      paidAt: new Date().toISOString(),
      paymentResult,
      updatedAt: new Date().toISOString()
    });
    
    const updatedDoc = await orderRef.get();
    return new Order({ id: updatedDoc.id, ...updatedDoc.data() });
  }

  // Update order to delivered
  static async updateToDelivered(id) {
    const orderRef = this.collection.doc(id);
    await orderRef.update({
      isDelivered: true,
      deliveredAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    
    const updatedDoc = await orderRef.get();
    return new Order({ id: updatedDoc.id, ...updatedDoc.data() });
  }
}

module.exports = Order;

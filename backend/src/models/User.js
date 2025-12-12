const { db } = require('../config/firebase');
const bcrypt = require('bcryptjs');

class User {
  constructor({
    id,
    name,
    email,
    password,
    role = 'user',
    resetPasswordToken = null,
    resetPasswordExpire = null,
    createdAt = new Date().toISOString(),
    updatedAt = new Date().toISOString()
  }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.role = role;
    this.resetPasswordToken = resetPasswordToken;
    this.resetPasswordExpire = resetPasswordExpire;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static collection = db.collection('users');

  // Encrypt password
  static async hashPassword(password) {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
  }

  // Match password
  async matchPassword(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
  }

  // Create user
  static async create(userData) {
    const { password, ...rest } = userData;
    const hashedPassword = await this.hashPassword(password);
    
    const userRef = await this.collection.add({
      ...rest,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    
    const userDoc = await userRef.get();
    return new User({ id: userRef.id, ...userDoc.data() });
  }

  // Find user by ID
  static async findById(id) {
    const doc = await this.collection.doc(id).get();
    if (!doc.exists) return null;
    return new User({ id: doc.id, ...doc.data() });
  }
  
  // Find all users
  static async findAll() {
    const snapshot = await this.collection.get();
    return snapshot.docs.map(doc => new User({ 
      id: doc.id, 
      ...doc.data() 
    }));
  }

  // Find user by email
  static async findOne({ email }) {
    const snapshot = await this.collection.where('email', '==', email).limit(1).get();
    if (snapshot.empty) {
      return null;
    }
    const doc = snapshot.docs[0];
    return new User({ id: doc.id, ...doc.data() });
  }

  // Update user
  static async findByIdAndUpdate(id, updateData) {
    const userRef = this.collection.doc(id);
    
    // If password is being updated, hash it first
    if (updateData.password) {
      updateData.password = await this.hashPassword(updateData.password);
    }
    
    await userRef.update({
      ...updateData,
      updatedAt: new Date().toISOString()
    });
    
    const updatedDoc = await userRef.get();
    return new User({ id: updatedDoc.id, ...updatedDoc.data() });
  }

  // Delete user
  static async findByIdAndDelete(id) {
    const userRef = this.collection.doc(id);
    const userDoc = await userRef.get();
    
    if (!userDoc.exists) {
      return null;
    }
    
    await userRef.delete();
    return new User({ id: userDoc.id, ...userDoc.data() });
  }
}

module.exports = User;

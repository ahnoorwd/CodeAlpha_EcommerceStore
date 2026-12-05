const mongoose = require('mongoose');

// Firebase handles login; MongoDB keeps a matching user so orders can belong to someone
const userSchema = new mongoose.Schema({
  firebaseUid: { type: String, required: true, unique: true },
  name:        { type: String, trim: true },
  email:       { type: String, lowercase: true },
  isAdmin:     { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
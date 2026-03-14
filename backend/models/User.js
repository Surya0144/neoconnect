const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // hashed
  role: { 
    type: String, 
    enum: ['Staff', 'Secretariat / Management', 'Case Manager', 'Admin (IT)'],
    default: 'Staff',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);

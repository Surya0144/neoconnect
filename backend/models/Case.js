const mongoose = require('mongoose');

const CaseSchema = new mongoose.Schema({
  trackingId: { type: String, required: true, unique: true },
  category: { 
    type: String, 
    enum: ['Safety', 'Policy', 'Facilities', 'HR', 'Other'],
    required: true
  },
  department: { type: String },
  location: { type: String },
  severity: { 
    type: String, 
    enum: ['Low', 'Medium', 'High'],
    required: true
  },
  isAnonymous: { type: Boolean, default: false },
  fileUrl: { type: String },
  status: { 
    type: String, 
    enum: ['New', 'Assigned', 'In Progress', 'Pending', 'Resolved', 'Escalated'],
    default: 'New'
  },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Case', CaseSchema);

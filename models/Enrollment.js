const mongoose = require('mongoose');

const enrollmentSchema = new mongoose.Schema({
  parentName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  childName: {
    type: String,
    required: true
  },
  childAge: {
    type: String,
    required: true
  },
  program: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  message: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Enrollment', enrollmentSchema);

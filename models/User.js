const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  password: { type: String, required: true },
  gender: { type: String, required: true },
  number: { type: Number, required: true },
  coursesEnrolled: [{
    courseName: String
  }]
});

module.exports = mongoose.model('User', userSchema);

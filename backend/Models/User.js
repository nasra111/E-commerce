const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },

    email: { type: String, required: true, unique: true },

    password: { type: String, required: true },

    role: {
        type: String,
        enum: ['ADMIN', 'SELLER', 'CUSTOMER'],
        default: 'CUSTOMER'
    },

   subscription: {
  plan: {
    type: String,
    enum: ["FREE", "PRO"],
    default: "FREE"
  },
  startDate: {
    type: Date
  },
  expiryDate: {
    type: Date
  }
}
});

module.exports = mongoose.model('User', userSchema);
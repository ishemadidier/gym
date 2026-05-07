const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  type: { type: String, required: true },
  price: { type: Number, required: true },
  durationDays: { type: Number, required: true },
}, { timestamps: true });

subscriptionSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.SubID = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Subscription', subscriptionSchema);

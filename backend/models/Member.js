const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  joinDate: { type: Date, default: Date.now },
  trainer: { type: mongoose.Schema.Types.ObjectId, ref: 'Trainer', default: null },
  subscription: { type: mongoose.Schema.Types.ObjectId, ref: 'Subscription', default: null },
}, { timestamps: true });

memberSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.MemberID = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Member', memberSchema);

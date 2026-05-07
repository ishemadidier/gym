const mongoose = require('mongoose');

const trainerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  specialization: { type: String },
}, { timestamps: true });

trainerSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.TrainerID = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

module.exports = mongoose.model('Trainer', trainerSchema);

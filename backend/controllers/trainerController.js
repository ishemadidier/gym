const Trainer = require('../models/Trainer');

exports.getAllTrainers = async (req, res) => {
  try {
    const trainers = await Trainer.find().sort({ createdAt: -1 });
    res.json(trainers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTrainerById = async (req, res) => {
  try {
    const trainer = await Trainer.findById(req.params.id);
    if (!trainer) return res.status(404).json({ error: 'Trainer not found' });
    res.json(trainer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createTrainer = async (req, res) => {
  const { Name, Email, Phone, Specialization } = req.body;
  try {
    const trainer = await Trainer.create({ name: Name, email: Email, phone: Phone, specialization: Specialization });
    res.status(201).json(trainer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateTrainer = async (req, res) => {
  const { Name, Email, Phone, Specialization } = req.body;
  try {
    const trainer = await Trainer.findByIdAndUpdate(
      req.params.id,
      { name: Name, email: Email, phone: Phone, specialization: Specialization },
      { new: true }
    );
    if (!trainer) return res.status(404).json({ error: 'Trainer not found' });
    res.json(trainer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.findByIdAndDelete(req.params.id);
    if (!trainer) return res.status(404).json({ error: 'Trainer not found' });
    res.json({ message: 'Trainer deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const Member = require('../models/Member');
const Trainer = require('../models/Trainer');
const Subscription = require('../models/Subscription');

const formatMember = (doc) => ({
  MemberID: doc._id,
  Name: doc.name,
  Email: doc.email,
  Phone: doc.phone,
  JoinDate: doc.joinDate,
  TrainerID: doc.trainer?._id || null,
  TrainerName: doc.trainer?.name || null,
  SubID: doc.subscription?._id || null,
  SubType: doc.subscription?.type || null,
});

exports.getAllMembers = async (req, res) => {
  try {
    const members = await Member.find()
      .populate('trainer', 'name')
      .populate('subscription', 'type')
      .sort({ createdAt: -1 });
    res.json(members.map(formatMember));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id)
      .populate('trainer', 'name')
      .populate('subscription', 'type');
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json(formatMember(member));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createMember = async (req, res) => {
  const { Name, Email, Phone, TrainerID, SubID } = req.body;
  try {
    const member = await Member.create({
      name: Name,
      email: Email,
      phone: Phone,
      trainer: TrainerID || null,
      subscription: SubID || null,
    });
    const populated = await Member.findById(member._id)
      .populate('trainer', 'name')
      .populate('subscription', 'type');
    res.status(201).json(formatMember(populated));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateMember = async (req, res) => {
  const { Name, Email, Phone, TrainerID, SubID } = req.body;
  try {
    const member = await Member.findByIdAndUpdate(
      req.params.id,
      { name: Name, email: Email, phone: Phone, trainer: TrainerID || null, subscription: SubID || null },
      { new: true }
    ).populate('trainer', 'name').populate('subscription', 'type');
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json(formatMember(member));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteMember = async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);
    if (!member) return res.status(404).json({ error: 'Member not found' });
    res.json({ message: 'Member deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

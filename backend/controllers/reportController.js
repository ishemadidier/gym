const Member = require('../models/Member');
const Payment = require('../models/Payment');
const Subscription = require('../models/Subscription');
const Trainer = require('../models/Trainer');

exports.getRevenueReport = async (req, res) => {
  try {
    const rows = await Payment.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$paymentDate' } },
          totalRevenue: { $sum: '$amount' },
        },
      },
      { $sort: { _id: -1 } },
      { $project: { _id: 0, Month: '$_id', TotalRevenue: 1 } },
    ]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMemberReport = async (req, res) => {
  try {
    const rows = await Subscription.aggregate([
      {
        $lookup: {
          from: 'members',
          localField: '_id',
          foreignField: 'subscription',
          as: 'members',
        },
      },
      {
        $project: {
          _id: 0,
          Plan: '$type',
          TotalMembers: { $size: '$members' },
        },
      },
    ]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTrainerReport = async (req, res) => {
  try {
    const rows = await Trainer.aggregate([
      {
        $lookup: {
          from: 'members',
          localField: '_id',
          foreignField: 'trainer',
          as: 'members',
        },
      },
      {
        $project: {
          _id: 0,
          Name: 1,
          MemberCount: { $size: '$members' },
        },
      },
    ]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.generateBill = async (req, res) => {
  const { MemberID } = req.params;
  try {
    const [member, payments] = await Promise.all([
      Member.findById(MemberID).populate('subscription').populate('trainer', 'name'),
      Payment.find({ member: MemberID }).sort({ paymentDate: -1 }),
    ]);

    if (!member) return res.status(404).json({ error: 'Member not found' });

    res.json({
      member: {
        MemberID: member._id,
        Name: member.name,
        Email: member.email,
        Phone: member.phone,
        JoinDate: member.joinDate,
        SubType: member.subscription?.type || null,
        Price: member.subscription?.price || null,
        TrainerName: member.trainer?.name || null,
      },
      payments: payments.map((p) => ({
        PaymentID: p._id,
        Amount: p.amount,
        PaymentDate: p.paymentDate,
      })),
      totalPaid: payments.reduce((sum, p) => sum + p.amount, 0),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const Payment = require('../models/Payment');

const formatPayment = (doc) => ({
  PaymentID: doc._id,
  Amount: doc.amount,
  PaymentDate: doc.paymentDate,
  MemberID: doc.member?._id || null,
  MemberName: doc.member?.name || null,
  SubID: doc.subscription?._id || null,
  SubType: doc.subscription?.type || null,
});

exports.getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('member', 'name')
      .populate('subscription', 'type')
      .sort({ paymentDate: -1 });
    res.json(payments.map(formatPayment));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate('member', 'name')
      .populate('subscription', 'type');
    if (!payment) return res.status(404).json({ error: 'Payment not found' });
    res.json(formatPayment(payment));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createPayment = async (req, res) => {
  const { Amount, PaymentDate, MemberID, SubID } = req.body;
  try {
    const payment = await Payment.create({
      amount: Amount,
      paymentDate: PaymentDate || new Date(),
      member: MemberID,
      subscription: SubID || null,
    });
    const populated = await Payment.findById(payment._id)
      .populate('member', 'name')
      .populate('subscription', 'type');
    res.status(201).json(formatPayment(populated));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updatePayment = async (req, res) => {
  const { Amount, PaymentDate, MemberID, SubID } = req.body;
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      { amount: Amount, paymentDate: PaymentDate, member: MemberID, subscription: SubID || null },
      { new: true }
    ).populate('member', 'name').populate('subscription', 'type');
    if (!payment) return res.status(404).json({ error: 'Payment not found' });
    res.json(formatPayment(payment));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);
    if (!payment) return res.status(404).json({ error: 'Payment not found' });
    res.json({ message: 'Payment deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

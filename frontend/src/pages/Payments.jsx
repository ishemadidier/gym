import React, { useState, useEffect } from 'react';
import { paymentAPI, memberAPI, subscriptionAPI } from '../services/api';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import FormInput from '../components/FormInput';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [members, setMembers] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ Amount: '', PaymentDate: '', MemberID: '', SubID: '' });

  const fetchData = async () => {
    try {
      const [pRes, mRes, sRes] = await Promise.all([
        paymentAPI.getAll(),
        memberAPI.getAll(),
        subscriptionAPI.getAll(),
      ]);
      setPayments(pRes.data);
      setMembers(mRes.data);
      setSubscriptions(sRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const resetForm = () => {
    setForm({ Amount: '', PaymentDate: new Date().toISOString().split('T')[0], MemberID: '', SubID: '' });
    setEditing(null);
  };

  const openCreate = () => { resetForm(); setModalOpen(true); };

  const openEdit = (payment) => {
    setForm({
      Amount: payment.Amount,
      PaymentDate: new Date(payment.PaymentDate).toISOString().split('T')[0],
      MemberID: payment.MemberID,
      SubID: payment.SubID || '',
    });
    setEditing(payment);
    setModalOpen(true);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        Amount: parseFloat(form.Amount),
        PaymentDate: form.PaymentDate,
        MemberID: form.MemberID,
        SubID: form.SubID || null,
      };
      if (editing) {
        await paymentAPI.update(editing.PaymentID, data);
      } else {
        await paymentAPI.create(data);
      }
      setModalOpen(false);
      resetForm();
      fetchData();
    } catch (err) {
      alert(err.response?.data?.error || 'Operation failed');
    }
  };

  const handleDelete = async (payment) => {
    if (window.confirm(`Delete payment #${payment.PaymentID}?`)) {
      try {
        await paymentAPI.delete(payment.PaymentID);
        fetchData();
      } catch (err) {
        alert(err.response?.data?.error || 'Delete failed');
      }
    }
  };

  const columns = [
    { header: 'ID', accessor: 'PaymentID' },
    { header: 'Member', accessor: 'MemberName' },
    { header: 'Amount', render: (row) => `$${parseFloat(row.Amount).toFixed(2)}` },
    { header: 'Date', render: (row) => new Date(row.PaymentDate).toLocaleDateString() },
    { header: 'Plan', accessor: 'SubType' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Payments</h1>
        <button onClick={openCreate} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          + Record Payment
        </button>
      </div>
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <DataTable columns={columns} data={payments} onEdit={openEdit} onDelete={handleDelete} loading={loading} />
      </div>
      <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); resetForm(); }} title={editing ? 'Edit Payment' : 'Record Payment'}>
        <form onSubmit={handleSubmit}>
          <FormInput label="Amount ($)" name="Amount" type="number" step="0.01" value={form.Amount} onChange={handleChange} required />
          <FormInput label="Payment Date" name="PaymentDate" type="date" value={form.PaymentDate} onChange={handleChange} />
          <FormInput
            label="Member"
            name="MemberID"
            value={form.MemberID}
            onChange={handleChange}
            required
            options={members.map((m) => ({ value: m.MemberID, label: m.Name }))}
          />
          <FormInput
            label="Subscription Plan"
            name="SubID"
            value={form.SubID}
            onChange={handleChange}
            options={subscriptions.map((s) => ({ value: s.SubID, label: `${s.Type} - $${s.Price}` }))}
          />
          <div className="flex justify-end space-x-3 mt-6">
            <button type="button" onClick={() => { setModalOpen(false); resetForm(); }} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              {editing ? 'Update' : 'Record'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Payments;

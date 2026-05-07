import React, { useState, useEffect } from 'react';
import { subscriptionAPI } from '../services/api';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import FormInput from '../components/FormInput';

const Subscriptions = () => {
  const [subscriptions, setSubscriptions] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ Type: '', Price: '', DurationDays: '' });

  const fetchData = async () => {
    try {
      const { data } = await subscriptionAPI.getAll();
      setSubscriptions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const resetForm = () => {
    setForm({ Type: '', Price: '', DurationDays: '' });
    setEditing(null);
  };

  const openCreate = () => { resetForm(); setModalOpen(true); };

  const openEdit = (sub) => {
    setForm({ Type: sub.Type, Price: sub.Price, DurationDays: sub.DurationDays });
    setEditing(sub);
    setModalOpen(true);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = { ...form, Price: parseFloat(form.Price), DurationDays: parseInt(form.DurationDays) };
      if (editing) {
        await subscriptionAPI.update(editing.SubID, data);
      } else {
        await subscriptionAPI.create(data);
      }
      setModalOpen(false);
      resetForm();
      fetchData();
    } catch (err) {
      alert(err.response?.data?.error || 'Operation failed');
    }
  };

  const handleDelete = async (sub) => {
    if (window.confirm(`Delete subscription ${sub.Type}?`)) {
      try {
        await subscriptionAPI.delete(sub.SubID);
        fetchData();
      } catch (err) {
        alert(err.response?.data?.error || 'Delete failed');
      }
    }
  };

  const columns = [
    { header: 'ID', accessor: 'SubID' },
    { header: 'Type', accessor: 'Type' },
    { header: 'Price', render: (row) => `$${parseFloat(row.Price).toFixed(2)}` },
    { header: 'Duration', render: (row) => `${row.DurationDays} days` },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Subscriptions</h1>
        <button onClick={openCreate} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          + Add Plan
        </button>
      </div>
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <DataTable columns={columns} data={subscriptions} onEdit={openEdit} onDelete={handleDelete} loading={loading} />
      </div>
      <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); resetForm(); }} title={editing ? 'Edit Subscription' : 'Add Subscription'}>
        <form onSubmit={handleSubmit}>
          <FormInput label="Plan Type" name="Type" value={form.Type} onChange={handleChange} required />
          <FormInput label="Price ($)" name="Price" type="number" step="0.01" value={form.Price} onChange={handleChange} required />
          <FormInput label="Duration (days)" name="DurationDays" type="number" value={form.DurationDays} onChange={handleChange} required />
          <div className="flex justify-end space-x-3 mt-6">
            <button type="button" onClick={() => { setModalOpen(false); resetForm(); }} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              {editing ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Subscriptions;

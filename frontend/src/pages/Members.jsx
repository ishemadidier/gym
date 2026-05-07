import React, { useState, useEffect } from 'react';
import { memberAPI, trainerAPI, subscriptionAPI } from '../services/api';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import FormInput from '../components/FormInput';

const Members = () => {
  const [members, setMembers] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ Name: '', Email: '', Phone: '', TrainerID: '', SubID: '' });

  const fetchData = async () => {
    try {
      const [mRes, tRes, sRes] = await Promise.all([
        memberAPI.getAll(),
        trainerAPI.getAll(),
        subscriptionAPI.getAll(),
      ]);
      setMembers(mRes.data);
      setTrainers(tRes.data);
      setSubscriptions(sRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const resetForm = () => {
    setForm({ Name: '', Email: '', Phone: '', TrainerID: '', SubID: '' });
    setEditing(null);
  };

  const openCreate = () => { resetForm(); setModalOpen(true); };

  const openEdit = (member) => {
    setForm({
      Name: member.Name,
      Email: member.Email,
      Phone: member.Phone || '',
      TrainerID: member.TrainerID || '',
      SubID: member.SubID || '',
    });
    setEditing(member);
    setModalOpen(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...form,
        TrainerID: form.TrainerID || null,
        SubID: form.SubID || null,
      };
      if (editing) {
        await memberAPI.update(editing.MemberID, data);
      } else {
        await memberAPI.create(data);
      }
      setModalOpen(false);
      resetForm();
      fetchData();
    } catch (err) {
      alert(err.response?.data?.error || 'Operation failed');
    }
  };

  const handleDelete = async (member) => {
    if (window.confirm(`Delete member ${member.Name}?`)) {
      try {
        await memberAPI.delete(member.MemberID);
        fetchData();
      } catch (err) {
        alert(err.response?.data?.error || 'Delete failed');
      }
    }
  };

  const columns = [
    { header: 'ID', accessor: 'MemberID' },
    { header: 'Name', accessor: 'Name' },
    { header: 'Email', accessor: 'Email' },
    { header: 'Phone', accessor: 'Phone' },
    { header: 'Trainer', accessor: 'TrainerName' },
    { header: 'Plan', accessor: 'SubType' },
    {
      header: 'Joined',
      render: (row) => new Date(row.JoinDate).toLocaleDateString(),
    },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Members</h1>
        <button onClick={openCreate} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          + Add Member
        </button>
      </div>
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <DataTable columns={columns} data={members} onEdit={openEdit} onDelete={handleDelete} loading={loading} />
      </div>
      <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); resetForm(); }} title={editing ? 'Edit Member' : 'Add Member'}>
        <form onSubmit={handleSubmit}>
          <FormInput label="Name" name="Name" value={form.Name} onChange={handleChange} required />
          <FormInput label="Email" name="Email" type="email" value={form.Email} onChange={handleChange} required />
          <FormInput label="Phone" name="Phone" value={form.Phone} onChange={handleChange} />
          <FormInput
            label="Trainer"
            name="TrainerID"
            value={form.TrainerID}
            onChange={handleChange}
            options={trainers.map((t) => ({ value: t.TrainerID, label: t.Name }))}
          />
          <FormInput
            label="Subscription"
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
              {editing ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Members;

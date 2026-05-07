import React, { useState, useEffect } from 'react';
import { trainerAPI } from '../services/api';
import DataTable from '../components/DataTable';
import Modal from '../components/Modal';
import FormInput from '../components/FormInput';

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ Name: '', Email: '', Phone: '', Specialization: '' });

  const fetchData = async () => {
    try {
      const { data } = await trainerAPI.getAll();
      setTrainers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const resetForm = () => {
    setForm({ Name: '', Email: '', Phone: '', Specialization: '' });
    setEditing(null);
  };

  const openCreate = () => { resetForm(); setModalOpen(true); };

  const openEdit = (trainer) => {
    setForm({
      Name: trainer.Name,
      Email: trainer.Email,
      Phone: trainer.Phone || '',
      Specialization: trainer.Specialization || '',
    });
    setEditing(trainer);
    setModalOpen(true);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await trainerAPI.update(editing.TrainerID, form);
      } else {
        await trainerAPI.create(form);
      }
      setModalOpen(false);
      resetForm();
      fetchData();
    } catch (err) {
      alert(err.response?.data?.error || 'Operation failed');
    }
  };

  const handleDelete = async (trainer) => {
    if (window.confirm(`Delete trainer ${trainer.Name}?`)) {
      try {
        await trainerAPI.delete(trainer.TrainerID);
        fetchData();
      } catch (err) {
        alert(err.response?.data?.error || 'Delete failed');
      }
    }
  };

  const columns = [
    { header: 'ID', accessor: 'TrainerID' },
    { header: 'Name', accessor: 'Name' },
    { header: 'Email', accessor: 'Email' },
    { header: 'Phone', accessor: 'Phone' },
    { header: 'Specialization', accessor: 'Specialization' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Trainers</h1>
        <button onClick={openCreate} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          + Add Trainer
        </button>
      </div>
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <DataTable columns={columns} data={trainers} onEdit={openEdit} onDelete={handleDelete} loading={loading} />
      </div>
      <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); resetForm(); }} title={editing ? 'Edit Trainer' : 'Add Trainer'}>
        <form onSubmit={handleSubmit}>
          <FormInput label="Name" name="Name" value={form.Name} onChange={handleChange} required />
          <FormInput label="Email" name="Email" type="email" value={form.Email} onChange={handleChange} required />
          <FormInput label="Phone" name="Phone" value={form.Phone} onChange={handleChange} />
          <FormInput label="Specialization" name="Specialization" value={form.Specialization} onChange={handleChange} />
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

export default Trainers;

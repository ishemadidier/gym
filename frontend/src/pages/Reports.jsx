import React, { useState, useEffect } from 'react';
import { reportAPI, memberAPI } from '../services/api';

const Reports = () => {
  const [revenue, setRevenue] = useState([]);
  const [memberReport, setMemberReport] = useState([]);
  const [trainerReport, setTrainerReport] = useState([]);
  const [members, setMembers] = useState([]);
  const [billData, setBillData] = useState(null);
  const [selectedMember, setSelectedMember] = useState('');
  const [billLoading, setBillLoading] = useState(false);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const [revRes, memRes, trainRes, allMem] = await Promise.all([
          reportAPI.revenue(),
          reportAPI.members(),
          reportAPI.trainers(),
          memberAPI.getAll(),
        ]);
        setRevenue(revRes.data);
        setMemberReport(memRes.data);
        setTrainerReport(trainRes.data);
        setMembers(allMem.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchReports();
  }, []);

  const generateBill = async () => {
    if (!selectedMember) return;
    setBillLoading(true);
    try {
      const { data } = await reportAPI.bill(selectedMember);
      setBillData(data);
    } catch (err) {
      alert('Failed to generate bill');
    } finally {
      setBillLoading(false);
    }
  };

  const printBill = () => {
    window.print();
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Reports & Bills</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Revenue Report</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 text-sm font-medium text-gray-500">Month</th>
                  <th className="text-right py-3 text-sm font-medium text-gray-500">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {revenue.map((r, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="py-3 text-sm">{r.Month}</td>
                    <td className="py-3 text-sm text-right font-medium">${parseFloat(r.TotalRevenue).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Members by Plan</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 text-sm font-medium text-gray-500">Plan</th>
                  <th className="text-right py-3 text-sm font-medium text-gray-500">Members</th>
                </tr>
              </thead>
              <tbody>
                {memberReport.map((r, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="py-3 text-sm">{r.Plan}</td>
                    <td className="py-3 text-sm text-right">{r.TotalMembers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Trainer Workload</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 text-sm font-medium text-gray-500">Trainer</th>
                  <th className="text-right py-3 text-sm font-medium text-gray-500">Members</th>
                </tr>
              </thead>
              <tbody>
                {trainerReport.map((r, idx) => (
                  <tr key={idx} className="border-b hover:bg-gray-50">
                    <td className="py-3 text-sm">{r.Name}</td>
                    <td className="py-3 text-sm text-right">{r.MemberCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Generate Bill</h2>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Select Member</label>
            <select
              value={selectedMember}
              onChange={(e) => { setSelectedMember(e.target.value); setBillData(null); }}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="">Choose a member...</option>
              {members.map((m) => (
                <option key={m.MemberID} value={m.MemberID}>{m.Name}</option>
              ))}
            </select>
          </div>
          <button
            onClick={generateBill}
            disabled={!selectedMember || billLoading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            {billLoading ? 'Generating...' : 'Generate Bill'}
          </button>

          {billData && (
            <div className="mt-6 border-t pt-4" id="bill">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Bill - {billData.member.Name}</h3>
                <button onClick={printBill} className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs transition-colors">
                  Print
                </button>
              </div>
              <div className="text-sm text-gray-600 mb-3">
                <p>Email: {billData.member.Email}</p>
                <p>Phone: {billData.member.Phone}</p>
                <p>Plan: {billData.member.SubType || 'N/A'}</p>
                <p>Trainer: {billData.member.TrainerName || 'N/A'}</p>
              </div>
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Date</th>
                    <th className="text-right py-2">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {billData.payments.map((p, idx) => (
                    <tr key={idx} className="border-b">
                      <td className="py-2">{new Date(p.PaymentDate).toLocaleDateString()}</td>
                      <td className="py-2 text-right">${parseFloat(p.Amount).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="font-bold">
                    <td className="py-2">Total Paid</td>
                    <td className="py-2 text-right">${billData.totalPaid.toFixed(2)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Reports;

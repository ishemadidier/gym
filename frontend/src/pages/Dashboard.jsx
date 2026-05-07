import React, { useState, useEffect } from 'react';
import { memberAPI, trainerAPI, subscriptionAPI, paymentAPI, reportAPI } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({ members: 0, trainers: 0, subscriptions: 0, payments: 0, revenue: 0 });
  const [recentPayments, setRecentPayments] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [m, t, s, p, rev] = await Promise.all([
          memberAPI.getAll(),
          trainerAPI.getAll(),
          subscriptionAPI.getAll(),
          paymentAPI.getAll(),
          reportAPI.revenue(),
        ]);
        const totalRev = rev.data.reduce((sum, r) => sum + parseFloat(r.TotalRevenue || 0), 0);
        setStats({
          members: m.data.length,
          trainers: t.data.length,
          subscriptions: s.data.length,
          payments: p.data.length,
          revenue: totalRev,
        });
        setRecentPayments(p.data.slice(0, 5));
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      }
    };
    fetchData();
  }, []);

  const cards = [
    { label: 'Total Members', value: stats.members, color: 'bg-blue-500' },
    { label: 'Trainers', value: stats.trainers, color: 'bg-green-500' },
    { label: 'Subscriptions', value: stats.subscriptions, color: 'bg-purple-500' },
    { label: 'Revenue', value: `$${stats.revenue.toFixed(2)}`, color: 'bg-yellow-500' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {cards.map((card, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className={`w-12 h-12 ${card.color} rounded-lg flex items-center justify-center mb-4`}>
              <span className="text-white text-xl font-bold">{card.value.toString().charAt(0)}</span>
            </div>
            <p className="text-gray-500 text-sm">{card.label}</p>
            <p className="text-2xl font-bold text-gray-800">{card.value}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Payments</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Member</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Date</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Plan</th>
              </tr>
            </thead>
            <tbody>
              {recentPayments.map((p, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm">{p.MemberName}</td>
                  <td className="py-3 px-4 text-sm font-medium">${parseFloat(p.Amount).toFixed(2)}</td>
                  <td className="py-3 px-4 text-sm">{new Date(p.PaymentDate).toLocaleDateString()}</td>
                  <td className="py-3 px-4 text-sm">{p.SubType || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

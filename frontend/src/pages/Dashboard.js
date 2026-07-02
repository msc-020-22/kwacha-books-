import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../api/client';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, FileText, Package } from 'lucide-react';

function Dashboard() {
  const { data: dashboard } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => api.get('/reports/dashboard').then(res => res.data.data)
  });

  const StatCard = ({ icon: Icon, title, value, trend }) => (
    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-indigo-600">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value || '0'}</p>
          {trend && <p className="text-green-600 text-xs mt-1">↑ {trend}</p>}
        </div>
        <Icon className="text-indigo-600" size={32} />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back to Kwacha Books</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={TrendingUp} title="Total Revenue" value="MWK 0" />
        <StatCard icon={FileText} title="Outstanding Invoices" value="0" />
        <StatCard icon={Users} title="Total Customers" value="0" />
        <StatCard icon={Package} title="Total Products" value="0" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={[]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="value" stroke="#4f46e5" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Expenses Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Expense Categories</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={[]} cx="50%" cy="50%" labelLine={false} label>{}</Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Invoices</h2>
          <div className="space-y-3">
            <p className="text-gray-500 text-center py-8">No recent invoices</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Expenses</h2>
          <div className="space-y-3">
            <p className="text-gray-500 text-center py-8">No recent expenses</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

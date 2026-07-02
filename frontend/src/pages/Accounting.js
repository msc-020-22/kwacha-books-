import React from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../api/client';
import { Plus } from 'lucide-react';

function Accounting() {
  const { data: chartOfAccounts = [] } = useQuery({
    queryKey: ['chartOfAccounts'],
    queryFn: () => api.get('/accounting/chart-of-accounts').then(res => res.data.data || [])
  });

  const { data: financials } = useQuery({
    queryKey: ['financials'],
    queryFn: () => api.get('/accounting/financial-statements').then(res => res.data.data)
  });

  const typeColors = {
    'Asset': 'bg-blue-100 text-blue-800',
    'Liability': 'bg-red-100 text-red-800',
    'Equity': 'bg-purple-100 text-purple-800',
    'Revenue': 'bg-green-100 text-green-800',
    'Expense': 'bg-orange-100 text-orange-800'
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Accounting</h1>
          <p className="text-gray-500 mt-1">Chart of Accounts and Journal Entries</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
          <Plus size={20} /> Journal Entry
        </button>
      </div>

      {/* Financial Summary */}
      {financials && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-500 text-sm">Total Assets</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">MWK {financials.balanceSheet?.assets?.toLocaleString() || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-500 text-sm">Total Liabilities</p>
            <p className="text-2xl font-bold text-gray-900 mt-2">MWK {financials.balanceSheet?.liabilities?.toLocaleString() || 0}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-500 text-sm">Net Income</p>
            <p className="text-2xl font-bold text-green-600 mt-2">MWK {financials.incomeStatement?.netIncome?.toLocaleString() || 0}</p>
          </div>
        </div>
      )}

      {/* Chart of Accounts */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-bold">Chart of Accounts</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Code</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Balance</th>
              </tr>
            </thead>
            <tbody>
              {chartOfAccounts.map(account => (
                <tr key={account.id} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono font-semibold text-gray-900">{account.code}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{account.name}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${typeColors[account.type] || ''}`}>
                      {account.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-semibold text-gray-900">MWK {account.balance?.toLocaleString() || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Accounting;
